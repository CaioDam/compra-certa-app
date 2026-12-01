import { useState } from 'react';
import { Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Botao from '../componentes/Botao';
import IconeBootstrap from '../componentes/IconeBootstrap';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function DuvidasGeminiScreen() {
  const [pergunta, setPergunta] = useState('');
  const [resposta, setResposta] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function enviarPergunta() {
    const texto = pergunta.trim();
    if (texto.length < 2 || carregando) {
      if (texto.length < 2) setErro('Escreva sua dúvida para continuar.');
      return;
    }

    setCarregando(true);
    setErro('');
    setResposta('');
    try {
      const resultado = await api.perguntarGemini(texto);
      setResposta(resultado.answer);
    } catch (erroApi) {
      setErro(erroApi.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <View style={estilos.cabecalho}>
        <View style={estilos.iconeCabecalho}>
          <IconeBootstrap nome="estrelas" tamanho={26} cor={cores.branco} />
        </View>
        <View style={estilos.textosCabecalho}>
          <Text style={estilos.titulo}>Dúvidas com o Gemini</Text>
          <Text style={estilos.descricao}>
            Tire dúvidas sobre produtos, especificações e escolhas de compra.
          </Text>
        </View>
      </View>

      <View style={estilos.aviso}>
        <IconeBootstrap nome="caixa" tamanho={18} cor={cores.verdeEscuro} />
        <Text style={estilos.textoAviso}>
          As respostas podem conter erros e não incluem preços ou estoque em tempo real. O uso pode consumir a cota da API; não envie dados pessoais.
        </Text>
      </View>

      <View style={estilos.cartaoPergunta}>
        <Text style={estilos.rotulo}>Qual é a sua dúvida?</Text>
        <TextInput
          style={estilos.campo}
          value={pergunta}
          onChangeText={setPergunta}
          placeholder="Ex.: qual processador combina com uma placa de vídeo intermediária?"
          placeholderTextColor={cores.cinza}
          multiline
          maxLength={1200}
          textAlignVertical="top"
          accessibilityLabel="Sua dúvida para o Gemini"
        />
        <Text style={estilos.contador}>{pergunta.length}/1200</Text>
        <Botao
          texto="Perguntar ao Gemini"
          icone="estrelas"
          aoPressionar={enviarPergunta}
          carregando={carregando}
        />
      </View>

      {erro ? <Text style={estilos.erro}>{erro}</Text> : null}

      {resposta ? (
        <View style={estilos.cartaoResposta}>
          <View style={estilos.tituloResposta}>
            <IconeBootstrap nome="estrelas" tamanho={18} cor={cores.verdeEscuro} />
            <Text style={estilos.rotulo}>Resposta do Gemini</Text>
          </View>
          <Text style={estilos.textoResposta}>{resposta}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    width: '100%',
    maxWidth: 820,
    alignSelf: 'center',
    paddingHorizontal: Platform.OS === 'web' ? 32 : 20,
    paddingTop: Platform.OS === 'web' ? 44 : 20,
    paddingBottom: 36,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.verdeClaro,
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  iconeCabecalho: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.verde,
    marginRight: 14,
  },
  textosCabecalho: { flex: 1, minWidth: 0 },
  titulo: { color: cores.grafite, fontSize: Platform.OS === 'web' ? 26 : 20, fontWeight: '800' },
  descricao: { color: cores.cinza, fontSize: 13, lineHeight: 19, marginTop: 4 },
  aviso: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
  },
  textoAviso: { flex: 1, minWidth: 0, color: cores.cinza, fontSize: 12, lineHeight: 18, marginLeft: 10 },
  cartaoPergunta: {
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    ...(Platform.OS === 'web' ? { boxShadow: '0px 5px 16px rgba(25, 48, 41, 0.06)' } : {}),
  },
  rotulo: { color: cores.grafite, fontSize: 15, fontWeight: '700' },
  campo: {
    minHeight: 126,
    borderWidth: 1,
    borderColor: cores.cinzaClaro,
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
    backgroundColor: cores.fundo,
    color: cores.grafite,
    fontSize: 14,
    lineHeight: 20,
  },
  contador: { color: cores.cinza, fontSize: 11, textAlign: 'right', marginTop: 6 },
  erro: { color: cores.vermelho, fontSize: 13, lineHeight: 19, marginTop: 14 },
  cartaoResposta: {
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginTop: 16,
    ...(Platform.OS === 'web' ? { boxShadow: '0px 5px 16px rgba(25, 48, 41, 0.06)' } : {}),
  },
  tituloResposta: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  textoResposta: { color: cores.grafite, fontSize: 14, lineHeight: 22, minWidth: 0 },
});
