import { useState } from 'react';
import { Linking, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Botao from '../componentes/Botao';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function BuscaProdutosScreen() {
  const [consulta, setConsulta] = useState('');
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function pesquisar() {
    const consultaLimpa = consulta.trim();
    if (!consultaLimpa || carregando) return;

    setCarregando(true);
    setErro('');
    setResultado(null);
    try {
      setResultado(await api.buscarProdutos(consultaLimpa));
    } catch (error) {
      setErro(error.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <Text style={estilos.titulo}>Compare preços de produtos</Text>
      <Text style={estilos.descricao}>
        Pesquise um produto para comparar preços de demonstração em diferentes lojas.
      </Text>

      <TextInput
        style={estilos.campo}
        value={consulta}
        onChangeText={setConsulta}
        placeholder="Ex.: fone sem fio para academia"
        placeholderTextColor={cores.cinza}
        multiline
        maxLength={500}
        textAlignVertical="top"
      />
      <Botao
        texto="Pesquisar"
        aoPressionar={pesquisar}
        carregando={carregando}
      />

      {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
      {resultado ? (
        <View style={estilos.cartao}>
          <Text style={estilos.tituloResposta}>Melhor preço simulado</Text>
          <Text style={estilos.precoDestaque}>
            {Number(resultado.best_offer.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </Text>
          <Text style={estilos.lojaDestaque}>{resultado.best_offer.store}</Text>
          <Text style={estilos.economia}>
            Você economizaria {Number(resultado.savings).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} em relação à loja mais cara
          </Text>
          <Text style={estilos.subtituloOfertas}>Ofertas encontradas</Text>
          {resultado.offers.map((oferta) => (
            <View key={oferta.store} style={estilos.oferta}>
              <View style={estilos.dadosOferta}>
                <Text style={estilos.nomeLoja}>{oferta.store}</Text>
                <Text style={estilos.precoOferta}>
                  {Number(oferta.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => Linking.openURL(oferta.url).catch((erroLink) => setErro(erroLink.message))}
                accessibilityRole="link"
              >
                <Text style={estilos.link}>Ver busca na loja</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ) : null}
      <Text style={estilos.aviso}>
        Valores fictícios para demonstração: não são preços reais nem confirmam disponibilidade. Os links abrem a busca do produto na loja.
      </Text>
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
    paddingTop: Platform.OS === 'web' ? 48 : 20,
    paddingBottom: 36,
  },
  titulo: { fontSize: Platform.OS === 'web' ? 30 : 20, fontWeight: '800', color: cores.grafite },
  descricao: { fontSize: 14, color: cores.cinza, marginTop: 6, marginBottom: 18 },
  campo: {
    minHeight: 110,
    borderWidth: 1,
    borderColor: cores.cinzaClaro,
    borderRadius: 12,
    padding: 14,
    backgroundColor: cores.branco,
    color: cores.grafite,
    fontSize: 15,
  },
  erro: { color: cores.vermelho, fontSize: 13, marginTop: 14 },
  cartao: {
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    marginTop: 20,
    ...(Platform.OS === 'web' ? { boxShadow: '0px 5px 16px rgba(25, 48, 41, 0.06)' } : {}),
  },
  tituloResposta: { fontSize: 16, fontWeight: '700', color: cores.grafite, marginBottom: 8 },
  precoDestaque: { color: cores.verdeEscuro, fontSize: 24, fontWeight: '800', marginBottom: 3 },
  lojaDestaque: { color: cores.cinza, fontSize: 13 },
  economia: { color: cores.verdeEscuro, fontSize: 14, fontWeight: '700', marginTop: 10 },
  subtituloOfertas: { color: cores.grafite, fontSize: 15, fontWeight: '700', marginTop: 20, marginBottom: 8 },
  oferta: { borderTopWidth: 1, borderTopColor: cores.cinzaClaro, paddingVertical: 10 },
  dadosOferta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  nomeLoja: { color: cores.grafite, fontSize: 14, fontWeight: '600' },
  precoOferta: { color: cores.grafite, fontSize: 14, fontWeight: '700' },
  link: { color: cores.verdeEscuro, fontSize: 13, fontWeight: '600' },
  aviso: { fontSize: 12, lineHeight: 18, color: cores.cinza, marginTop: 16 },
});
