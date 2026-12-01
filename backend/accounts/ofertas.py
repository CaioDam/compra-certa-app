from hashlib import sha256
from urllib.parse import quote_plus


LOJAS = (
    ("KaBuM!", "https://www.kabum.com.br/busca/{}"),
    ("Amazon Brasil", "https://www.amazon.com.br/s?k={}"),
    ("Mercado Livre", "https://lista.mercadolivre.com.br/{}"),
)

PRODUTOS_SIMULADOS = (
    {
        "id": "processador-ryzen-7800x3d",
        "name": "AMD Ryzen 7 7800X3D",
        "category": "Processador",
        "description": "Processador para desktop com preços de demonstração.",
    },
    {
        "id": "placa-video-rtx-4060",
        "name": "GeForce RTX 4060 8 GB",
        "category": "Placa de vídeo",
        "description": "Placa de vídeo com preços de demonstração.",
    },
    {
        "id": "ssd-nvme-1tb",
        "name": "SSD NVMe 1 TB",
        "category": "SSD",
        "description": "Armazenamento NVMe com preços de demonstração.",
    },
    {
        "id": "memoria-ddr5-32gb",
        "name": "Memória DDR5 32 GB (2 x 16 GB)",
        "category": "Memória RAM",
        "description": "Kit de memória com preços de demonstração.",
    },
)


def gerar_ofertas_simuladas(query):
    digest = sha256(query.casefold().encode("utf-8")).digest()
    preco_base_centavos = 50000 + int.from_bytes(digest[:4], "big") % 1000000
    diferencas = (
        0,
        200 + int.from_bytes(digest[4:6], "big") % 1801,
        400 + int.from_bytes(digest[6:8], "big") % 3601,
    )
    deslocamento = digest[8] % len(LOJAS)
    termo = quote_plus(query)

    ofertas = [
        {
            "store": nome,
            "price_cents": preco_base_centavos + diferencas[indice],
            "url": url.format(termo),
        }
        for indice, (nome, url) in enumerate(LOJAS[deslocamento:] + LOJAS[:deslocamento])
    ]
    ofertas.sort(key=lambda oferta: oferta["price_cents"])
    melhor_oferta = ofertas[0]
    economia_centavos = ofertas[-1]["price_cents"] - melhor_oferta["price_cents"]

    for oferta in ofertas:
        centavos = oferta.pop("price_cents")
        oferta["price"] = f"{centavos // 100}.{centavos % 100:02d}"

    return {
        "simulated": True,
        "best_offer": melhor_oferta,
        "savings": f"{economia_centavos // 100}.{economia_centavos % 100:02d}",
        "offers": ofertas,
    }


def listar_produtos_simulados():
    return [
        {**produto, **gerar_ofertas_simuladas(produto["name"])}
        for produto in PRODUTOS_SIMULADOS
    ]
