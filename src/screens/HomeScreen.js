import { useCallback, useState } from 'react';
import { Alert, FlatList, Image, Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Botao from '../componentes/Botao';
import CartaoProduto from '../componentes/CartaoProduto';
import ImagemProdutoDemonstracao from '../componentes/ImagemProdutoDemonstracao';
import IconeBootstrap from '../componentes/IconeBootstrap';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function HomeScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [produtosSimulados, setProdutosSimulados] = useState([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  const carregarProdutos = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      const [listaProdutos, listaSimulados] = await Promise.all([
        api.listarProdutos(),
        api.listarProdutosSimulados(),
      ]);
      setProdutos(listaProdutos);
      setProdutosSimulados(listaSimulados);
    } catch (erroApi) {
      setErro(erroApi.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useFocusEffect(useCallback(() => {
    carregarProdutos();
  }, [carregarProdutos]));

  async function atualizarProduto(id, dados) {
    try {
      await api.atualizarProduto(id, dados);
      await carregarProdutos();
    } catch (erroApi) {
      setErro(erroApi.message);
    }
  }

  function abrirLink(url) {
    Linking.openURL(url).catch((erroLink) => setErro(erroLink.message));
  }

  function excluirProduto(produto) {
    Alert.alert('Excluir produto', `Deseja excluir "${produto.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.excluirProduto(produto.id);
            await carregarProdutos();
          } catch (erroApi) {
            setErro(erroApi.message);
          }
        },
      },
    ]);
  }

  const categorias = [...new Set(produtos.map((produto) => produto.category).filter(Boolean))];
  const acoesMobile = [
    {
      chave: 'cadastrar',
      texto: 'Cadastrar produto',
      icone: 'mais',
      aoPressionar: () => navigation.navigate('FormularioProduto'),
    },
    {
      chave: 'gemini',
      texto: 'Dúvidas com o Gemini',
      icone: 'estrelas',
      aoPressionar: () => navigation.navigate('DuvidasGemini'),
    },
    {
      chave: 'comparar',
      texto: 'Comparar produtos',
      icone: 'comparacao',
      aoPressionar: () => navigation.navigate('Comparar'),
    },
  ];
  const botoesWeb = (
    <View style={estilos.acoesTopo}>
      <Botao
        texto="Cadastrar produto"
        icone="mais"
        aoPressionar={() => navigation.navigate('FormularioProduto')}
        style={estilos.botaoTopo}
      />
      <Botao
        texto="Dúvidas com o Gemini"
        icone="estrelas"
        variante="secundario"
        aoPressionar={() => navigation.navigate('DuvidasGemini')}
        style={estilos.botaoTopo}
      />
      <Botao
        texto="Comparar meus produtos"
        icone="comparacao"
        variante="secundario"
        aoPressionar={() => navigation.navigate('Comparar')}
        style={estilos.botaoTopo}
      />
    </View>
  );

  return (
    <View style={estilos.tela}>
      <FlatList
        style={estilos.lista}
        contentContainerStyle={estilos.conteudo}
        data={produtos}
        numColumns={Platform.OS === 'web' ? 2 : 1}
        columnWrapperStyle={Platform.OS === 'web' ? estilos.linhaProdutosWeb : undefined}
        keyExtractor={(produto) => String(produto.id)}
        ListHeaderComponent={
          <View>
            <View style={estilos.cabecalho}>
              <Image source={require('../../assets/logo.png')} style={estilos.logo} />
              <View>
                <Text style={estilos.saudacao}>Olá!</Text>
                <Text style={estilos.titulo}>Meus produtos</Text>
              </View>
            </View>
            {Platform.OS === 'web' ? botoesWeb : null}
            <View style={estilos.secaoSimulados}>
              <Text style={estilos.tituloSecao}>Produtos para comparar</Text>
              <Text style={estilos.descricaoSecao}>
                Imagens ilustrativas. Ofertas de demonstração em três lojas; preços simulados. Acesse a página do fabricante para conferir o produto.
              </Text>
              {produtosSimulados.map((produto) => (
                <View key={produto.id} style={estilos.cartaoSimulado}>
                  <ImagemProdutoDemonstracao produto={produto} aoFalharLink={setErro} />
                  <Text style={estilos.nomeSimulado}>{produto.name}</Text>
                  <Text style={estilos.categoriaSimulada}>{produto.category}</Text>
                  <Text style={estilos.lojaSimulada}>
                    Menor preço: {Number(produto.best_offer.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} · {produto.best_offer.store}
                  </Text>
                  <Text style={estilos.economiaSimulada}>
                    Economize {Number(produto.savings).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} na comparação
                  </Text>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Comparar', { produtoSimulado: produto })}
                    accessibilityRole="button"
                  >
                    <Text style={estilos.linkComparar}>Comparar preços das lojas</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => abrirLink(produto.product_url)}
                    accessibilityRole="link"
                  >
                    <Text style={estilos.linkComparar}>Ver página oficial do produto</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
            {categorias.length ? (
              <View style={estilos.categorias}>
                {categorias.map((categoria) => (
                  <TouchableOpacity
                    key={categoria}
                    style={estilos.categoria}
                    onPress={() => navigation.navigate('Categoria', { nome: categoria })}
                  >
                    <Text style={estilos.textoCategoria}>{categoria}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}
            {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
            {carregando ? <Text style={estilos.mensagem}>Carregando produtos...</Text> : null}
          </View>
        }
        renderItem={({ item }) => (
          <CartaoProduto
            produto={item}
            aoPressionar={() => navigation.navigate('Produto', { produtoId: item.id })}
            aoFavoritar={() => atualizarProduto(item.id, { is_favorite: !item.is_favorite })}
            aoAlternarLista={() => atualizarProduto(item.id, { in_shopping_list: !item.in_shopping_list })}
            aoEditar={() => navigation.navigate('FormularioProduto', { produto: item })}
            aoExcluir={() => excluirProduto(item)}
          />
        )}
        ListEmptyComponent={
          !carregando && !erro ? (
            <Text style={estilos.mensagem}>Você ainda não cadastrou produtos próprios.</Text>
          ) : null
        }
      />
      {Platform.OS !== 'web' ? (
        <View style={estilos.acoesFixas}>
          {acoesMobile.map((acao) => (
            <TouchableOpacity
              key={acao.chave}
              style={[
                estilos.acaoFixa,
                acao.chave === 'gemini' ? estilos.acaoGemini : null,
              ]}
              onPress={acao.aoPressionar}
              accessibilityRole="button"
              accessibilityLabel={acao.texto}
            >
              <IconeBootstrap
                nome={acao.icone}
                tamanho={20}
                cor={acao.chave === 'gemini' ? cores.branco : cores.verdeEscuro}
              />
              <Text style={[
                estilos.textoAcaoFixa,
                acao.chave === 'gemini' ? estilos.textoAcaoGemini : null,
              ]}>
                {acao.texto}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  lista: { flex: 1 },
  conteudo: {
    width: '100%',
    maxWidth: 1240,
    alignSelf: 'center',
    paddingHorizontal: Platform.OS === 'web' ? 36 : 20,
    paddingTop: Platform.OS === 'web' ? 96 : 16,
    paddingBottom: Platform.OS === 'web' ? 32 : 112,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Platform.OS === 'web' ? cores.verdeClaro : 'transparent',
    borderRadius: 22,
    padding: Platform.OS === 'web' ? 24 : 0,
    marginBottom: 16,
  },
  logo: {
    width: Platform.OS === 'web' ? 58 : 42,
    height: Platform.OS === 'web' ? 58 : 42,
    borderRadius: 14,
    marginRight: 14,
  },
  saudacao: { color: cores.cinza, fontSize: 12 },
  titulo: { color: cores.grafite, fontSize: Platform.OS === 'web' ? 28 : 20, fontWeight: '800' },
  acoesTopo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 12,
  },
  botaoTopo: { flex: 1, minWidth: 210, marginHorizontal: 6 },
  acoesFixas: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: cores.branco,
    borderTopWidth: 1,
    borderTopColor: cores.cinzaClaro,
    elevation: 10,
    shadowColor: cores.grafite,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    zIndex: 10,
  },
  acaoFixa: {
    flex: 1,
    minWidth: 0,
    minHeight: 66,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    paddingHorizontal: 4,
    paddingVertical: 6,
  },
  acaoGemini: { backgroundColor: cores.verde },
  textoAcaoFixa: {
    color: cores.verdeEscuro,
    fontSize: 11,
    fontWeight: '700',
    lineHeight: 14,
    marginTop: 4,
    textAlign: 'center',
  },
  textoAcaoGemini: { color: cores.branco },
  secaoSimulados: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    flexWrap: 'wrap',
    marginTop: 14,
    marginBottom: 16,
  },
  tituloSecao: {
    width: '100%',
    color: cores.grafite,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  descricaoSecao: { width: '100%', color: cores.cinza, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  cartaoSimulado: {
    width: Platform.OS === 'web' ? '48.5%' : '100%',
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
    marginRight: Platform.OS === 'web' ? '1.5%' : 0,
    ...(Platform.OS === 'web' ? { boxShadow: '0px 5px 16px rgba(25, 48, 41, 0.06)' } : {}),
  },
  nomeSimulado: { color: cores.grafite, fontSize: 14, fontWeight: '700' },
  categoriaSimulada: { color: cores.cinza, fontSize: 12, marginTop: 3 },
  lojaSimulada: { color: cores.verdeEscuro, fontSize: 14, fontWeight: '700', marginTop: 9 },
  economiaSimulada: { color: cores.cinza, fontSize: 12, marginTop: 4 },
  linkComparar: { color: cores.verdeEscuro, fontSize: 12, fontWeight: '700', marginTop: 10 },
  linhaProdutosWeb: { justifyContent: 'space-between' },
  categorias: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 16 },
  categoria: {
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderRadius: 18,
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  textoCategoria: { color: cores.verdeEscuro, fontSize: 12, fontWeight: '600' },
  erro: { color: cores.vermelho, fontSize: 13, marginTop: 14 },
  mensagem: { color: cores.cinza, fontSize: 13, textAlign: 'center', marginTop: 24 },
});
