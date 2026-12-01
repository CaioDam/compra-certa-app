import json
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from django.conf import settings


class GeminiConfigurationError(Exception):
    pass


class GeminiUpstreamError(Exception):
    pass


def responder_duvida(question):
    api_key = settings.GEMINI_API_KEY
    if not api_key:
        raise GeminiConfigurationError(
            "Configure GEMINI_API_KEY em backend/.env para habilitar as dúvidas com Gemini."
        )

    prompt = (
        "Você é o assistente do Compra Certa. Responda em português brasileiro, com clareza e "
        "concisão. Ajude com dúvidas sobre produtos, especificações e comparação de compras. "
        "Você não tem acesso à internet nem a preços ou estoques atuais: não invente valores, "
        "disponibilidade, frete ou links e não diga que consultou lojas. Os preços exibidos no "
        "aplicativo são simulados. Quando não tiver certeza, deixe isso claro.\n\n"
        f"Pergunta: {question}"
    )
    request_data = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.4, "maxOutputTokens": 768},
    }
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"{quote(settings.GEMINI_MODEL, safe='')}:generateContent"
    )
    request = Request(
        url,
        data=json.dumps(request_data).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=30) as response:
            data = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        if error.code == 429:
            message = "A cota do Gemini foi atingida. Tente novamente mais tarde."
        elif error.code in (400, 403):
            message = "A chave ou a configuração do Gemini foi rejeitada. Verifique backend/.env."
        else:
            message = f"O Gemini respondeu com HTTP {error.code}. Tente novamente mais tarde."
        raise GeminiUpstreamError(message) from error
    except (URLError, TimeoutError) as error:
        raise GeminiUpstreamError(
            "Não foi possível conectar ao Gemini. Verifique a conexão e tente novamente."
        ) from error
    except (json.JSONDecodeError, UnicodeDecodeError) as error:
        raise GeminiUpstreamError("O Gemini retornou uma resposta inválida.") from error

    if not isinstance(data, dict):
        raise GeminiUpstreamError("O Gemini retornou uma resposta inválida.")

    candidates = data.get("candidates")
    if not isinstance(candidates, list) or not candidates or not isinstance(candidates[0], dict):
        raise GeminiUpstreamError("O Gemini não retornou uma resposta para essa pergunta.")

    content = candidates[0].get("content")
    parts = content.get("parts") if isinstance(content, dict) else None
    if not isinstance(parts, list):
        raise GeminiUpstreamError("O Gemini não retornou uma resposta para essa pergunta.")

    answer = "\n".join(
        part["text"].strip()
        for part in parts
        if isinstance(part, dict)
        and isinstance(part.get("text"), str)
        and part["text"].strip()
    )
    if not answer:
        raise GeminiUpstreamError("O Gemini não retornou uma resposta para essa pergunta.")

    return answer
