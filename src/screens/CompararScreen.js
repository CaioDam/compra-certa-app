import { useEffect, useState } from 'react';
import { FlatList, Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ImagemProdutoDemonstracao from '../componentes/ImagemProdutoDemonstracao';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function CompararScreen({ route }) {
  const [produtos, setProdutos] = useState([]);
  const [selecionados, setSelecionados] = useState([]);
  const [erro, setErro] = useState('');
  const produtoSimulado = route.params?.produtoSimulado;

  useEffect(() => {
    api.listarProdutos()
      .then(setProdutos)
      .catch((erroApi) => setErro(erroApi.message));
  }, []);

  function alternarSelecao(produto) {
    setErro('');
    if (selecionados.some((item) => item.id === produto.id)) {
      setSelecionados(selecionados.filter((item) => item.id !== produto.id));
    } else if (selecionados.length < 2) {
      setSelecionados([...selecionados, produto]);
    } else {
      setErro('Selecione no máximo dois produtos.');
    }
  }

  return (
    <FlatList
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      data={produtos}
      numColumns={Platform.OS === 'web' ? 2 : 1}
      columnWrapperStyle={Platform.OS === 'web' ? estilos.linhaProdutosWeb : undefined}
      keyExtractor={(produto) => String(produto.id)}
      ListHeaderComponent={
        <View>
          <Text style={estilos.titulo}>Comparar produtos</Text>
          <Text style={estilos.aviso}>
            {produtoSimulado
              ? 'Preços simulados para demonstração; confira os valores diretamente na loja antes de comprar.'
              : 'Selecione até dois produtos cadastrados para comparar. Escolha um produto simulado na tela inicial para comparar preços entre lojas.'}
          </Text>
          {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
          {produtoSimulado ? (
            <View style={estilos.ofertas}>
              <ImagemProdutoDemonstracao produto={produtoSimulado} aoFalharLink={setErro} />
              <Text style={estilos.nome}>{produtoSimulado.name}</Text>
              <Text style={estilos.categoria}>{produtoSimulado.category}</Text>
              <TouchableOpacity
                onPress={() => Linking.openURL(produtoSimulado.product_url).catch((erroLink) => setErro(erroLink.message))}
                accessibilityRole="link"
              >
                <Text style={estilos.link}>Ver página oficial do produto</Text>
              </TouchableOpacity>
              <Text style={estilos.melhorPreco}>
                Menor preço: {Number(produtoSimulado.best_offer.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} · {produtoSimulado.best_offer.store}
              </Text>
              <Text style={estilos.economia}>
                Economia simulada de {Number(produtoSimulado.savings).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </Text>
              <Text style={estilos.subtituloOfertas}>Preços por loja</Text>
              {produtoSimulado.offers.map((oferta) => (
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
                    <Text style={estilos.link}>Buscar produto na loja</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ) : null}
          {produtos.length ? (
            <Text style={estilos.subtituloProdutos}>Comparar produtos cadastrados</Text>
          ) : null}
          {selecionados.length ? (
            <View style={estilos.comparacao}>
              {selecionados.map((produto) => (
                <View key={produto.id} style={estilos.cartao}>
                  <Text style={estilos.nome}>{produto.name}</Text>
                  {produto.category ? <Text style={estilos.categoria}>{produto.category}</Text> : null}
                  {produto.description ? <Text style={estilos.descricao}>{produto.description}</Text> : null}
                </View>
              ))}
            </View>
          ) : null}
        </View>
      }
      renderItem={({ item }) => {
        const selecionado = selecionados.some((produto) => produto.id === item.id);
        return (
          <TouchableOpacity
            style={[estilos.item, selecionado && estilos.itemSelecionado]}
            onPress={() => alternarSelecao(item)}
          >
            <Text style={estilos.nome}>{item.name}</Text>
            <Text style={estilos.selecao}>{selecionado ? 'Selecionado' : 'Toque para comparar'}</Text>
          </TouchableOpacity>
        );
      }}
      ListEmptyComponent={
        !erro && !produtoSimulado ? <Text style={estilos.vazio}>Cadastre produtos para poder compará-los.</Text> : null
      }
    />
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    width: '100%',
    maxWidth: 980,
    alignSelf: 'center',
    paddingHorizontal: Platform.OS === 'web' ? 32 : 20,
    paddingTop: Platform.OS === 'web' ? 36 : 20,
    paddingBottom: 36,
  },
  titulo: { color: cores.grafite, fontSize: Platform.OS === 'web' ? 30 : 20, fontWeight: '800', marginBottom: 8 },
  aviso: { color: cores.cinza, fontSize: 12, lineHeight: 18, marginBottom: 14 },
  erro: { color: cores.vermelho, fontSize: 13, marginBottom: 10 },
  comparacao: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  ofertas: {
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    ...(Platform.OS === 'web' ? { boxShadow: '0px 5px 16px rgba(25, 48, 41, 0.06)' } : {}),
  },
  cartao: { flexGrow: 1, flexBasis: '45%', backgroundColor: cores.branco, borderRadius: 12, padding: 12, marginRight: 8, marginBottom: 8 },
  item: { backgroundColor: cores.branco, borderRadius: 12, padding: 14, marginBottom: 8 },
  linhaProdutosWeb: { justifyContent: 'space-between' },
  itemSelecionado: { borderWidth: 1.5, borderColor: cores.verde },
  nome: { color: cores.grafite, fontSize: 14, fontWeight: '700' },
  categoria: { color: cores.verdeEscuro, fontSize: 12, marginTop: 4 },
  descricao: { color: cores.cinza, fontSize: 12, lineHeight: 17, marginTop: 6 },
  selecao: { color: cores.verdeEscuro, fontSize: 11, marginTop: 5 },
  melhorPreco: { color: cores.verdeEscuro, fontSize: 14, fontWeight: '700', marginTop: 8 },
  economia: { color: cores.cinza, fontSize: 12, marginTop: 4 },
  subtituloOfertas: { color: cores.grafite, fontSize: 14, fontWeight: '700', marginTop: 16, marginBottom: 6 },
  subtituloProdutos: { color: cores.grafite, fontSize: 14, fontWeight: '700', marginBottom: 8 },
  oferta: { borderTopWidth: 1, borderTopColor: cores.cinzaClaro, paddingVertical: 9 },
  dadosOferta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  nomeLoja: { color: cores.grafite, fontSize: 13, fontWeight: '600' },
  precoOferta: { color: cores.grafite, fontSize: 13, fontWeight: '700' },
  link: { color: cores.verdeEscuro, fontSize: 12, fontWeight: '600' },
  vazio: { color: cores.cinza, fontSize: 13, textAlign: 'center', marginTop: 24 },
});
