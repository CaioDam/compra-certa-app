import { Image, Text, StyleSheet, TouchableOpacity, View, Platform } from 'react-native';
import { cores } from '../theme/cores';

export default function CartaoProduto({
  produto,
  aoPressionar,
  aoFavoritar,
  aoAlternarLista,
  aoEditar,
  aoExcluir,
}) {
  return (
    <View style={estilos.cartao}>
      <View style={estilos.informacoes}>
        {produto.image ? (
          <Image source={{ uri: produto.image }} style={estilos.imagem} resizeMode="cover" />
        ) : (
          <View style={estilos.semImagem}><Text style={estilos.textoSemImagem}>Sem imagem</Text></View>
        )}
        <TouchableOpacity style={estilos.detalhes} onPress={aoPressionar} activeOpacity={0.75}>
          <Text style={estilos.nome}>{produto.name}</Text>
          {produto.category ? <Text style={estilos.categoria}>{produto.category}</Text> : null}
          {produto.description ? (
            <Text style={estilos.descricao} numberOfLines={Platform.OS === 'web' ? 3 : undefined}>
              {produto.description}
            </Text>
          ) : null}
        </TouchableOpacity>
      </View>

      <View style={estilos.acoes}>
        {aoFavoritar ? (
          <TouchableOpacity style={estilos.botaoAcao} onPress={aoFavoritar} accessibilityRole="button">
            <Text style={estilos.acao}>{produto.is_favorite ? 'Remover favorito' : 'Favoritar'}</Text>
          </TouchableOpacity>
        ) : null}
        {aoAlternarLista ? (
          <TouchableOpacity style={estilos.botaoAcao} onPress={aoAlternarLista} accessibilityRole="button">
            <Text style={estilos.acao}>{produto.in_shopping_list ? 'Remover da lista' : 'Adicionar à lista'}</Text>
          </TouchableOpacity>
        ) : null}
        {aoEditar ? (
          <TouchableOpacity style={estilos.botaoAcao} onPress={aoEditar} accessibilityRole="button">
            <Text style={estilos.acao}>Editar</Text>
          </TouchableOpacity>
        ) : null}
        {aoExcluir ? (
          <TouchableOpacity style={estilos.botaoAcao} onPress={aoExcluir} accessibilityRole="button">
            <Text style={estilos.acaoExcluir}>Excluir</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flex: 1,
    minWidth: 0,
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    ...(Platform.OS === 'web'
      ? { boxShadow: '0px 5px 16px rgba(25, 48, 41, 0.06)' }
      : {}),
  },
  informacoes: { flexDirection: 'row', alignItems: 'center' },
  imagem: {
    width: Platform.OS === 'web' ? 88 : 72,
    height: Platform.OS === 'web' ? 88 : 72,
    borderRadius: 12,
    marginRight: 14,
  },
  semImagem: {
    width: Platform.OS === 'web' ? 88 : 72,
    height: Platform.OS === 'web' ? 88 : 72,
    borderRadius: 12,
    backgroundColor: cores.fundo,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textoSemImagem: { color: cores.cinza, fontSize: 9, textAlign: 'center' },
  detalhes: { flex: 1, minWidth: 0 },
  nome: { color: cores.grafite, fontSize: 15, fontWeight: '700' },
  categoria: { color: cores.verdeEscuro, fontSize: 12, marginTop: 4 },
  descricao: { color: cores.cinza, fontSize: 13, lineHeight: 18, marginTop: 6, minWidth: 0 },
  acoes: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  botaoAcao: {
    backgroundColor: cores.verdeClaro,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginRight: 8,
    marginTop: 6,
    ...(Platform.OS === 'web' ? { cursor: 'pointer' } : {}),
  },
  acao: { color: cores.verdeEscuro, fontSize: 12, fontWeight: '700' },
  acaoExcluir: { color: cores.vermelho, fontSize: 12, fontWeight: '700' },
});
