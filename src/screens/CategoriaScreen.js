import { useCallback, useState } from 'react';
import { FlatList, Platform, StyleSheet, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import CartaoProduto from '../componentes/CartaoProduto';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function CategoriaScreen({ route, navigation }) {
  const { nome } = route.params;
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro('');
    try {
      setProdutos(await api.listarProdutosPorCategoria(nome));
    } catch (erroApi) {
      setErro(erroApi.message);
    } finally {
      setCarregando(false);
    }
  }, [nome]);

  useFocusEffect(useCallback(() => {
    carregar();
  }, [carregar]));

  async function atualizarProduto(id, dados) {
    try {
      await api.atualizarProduto(id, dados);
      await carregar();
    } catch (erroApi) {
      setErro(erroApi.message);
    }
  }

  return (
    <FlatList
      style={estilos.tela}
      contentContainerStyle={estilos.conteudo}
      data={produtos}
      keyExtractor={(produto) => String(produto.id)}
      ListHeaderComponent={
        <>
          <Text style={estilos.titulo}>{nome}</Text>
          {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
          {carregando ? <Text style={estilos.mensagem}>Carregando produtos...</Text> : null}
        </>
      }
      renderItem={({ item }) => (
        <CartaoProduto
          produto={item}
          aoPressionar={() => navigation.navigate('Produto', { produtoId: item.id })}
          aoFavoritar={() => atualizarProduto(item.id, { is_favorite: !item.is_favorite })}
          aoAlternarLista={() => atualizarProduto(item.id, { in_shopping_list: !item.in_shopping_list })}
        />
      )}
      ListEmptyComponent={
        !carregando && !erro ? (
          <Text style={estilos.mensagem}>Você não cadastrou produtos nessa categoria.</Text>
        ) : null
      }
    />
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    paddingHorizontal: Platform.OS === 'web' ? 32 : 20,
    paddingTop: Platform.OS === 'web' ? 32 : 16,
    paddingBottom: 32,
  },
  titulo: { color: cores.grafite, fontSize: Platform.OS === 'web' ? 30 : 20, fontWeight: '800', marginBottom: 14 },
  erro: { color: cores.vermelho, fontSize: 13, marginBottom: 10 },
  mensagem: { color: cores.cinza, fontSize: 13, textAlign: 'center', marginTop: 24 },
});
