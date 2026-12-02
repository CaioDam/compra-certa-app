import { useState } from 'react';
import { Image, Linking, StyleSheet, Text, View } from 'react-native';
import { cores } from '../theme/cores';

export default function ImagemProdutoDemonstracao({ produto, aoFalharLink }) {
  const [erroImagem, setErroImagem] = useState(false);

  function abrirLink(url) {
    Linking.openURL(url).catch((erro) => aoFalharLink(erro.message));
  }

  return (
    <View style={estilos.container}>
      {produto.image_url && !erroImagem ? (
        <Image
          source={{ uri: produto.image_url }}
          style={estilos.imagem}
          resizeMode="contain"
          onError={() => setErroImagem(true)}
          accessibilityLabel={`Imagem ilustrativa de ${produto.name}`}
        />
      ) : (
        <View style={[estilos.imagem, estilos.semImagem]}>
          <Text style={estilos.textoSemImagem}>Imagem indisponível</Text>
        </View>
      )}
      <Text style={estilos.credito}>
        Imagem ilustrativa: {produto.image_title} —{' '}
        <Text onPress={() => abrirLink(produto.image_source_url)} accessibilityRole="link">
          {produto.image_credit}
        </Text>
        {' · '}
        <Text onPress={() => abrirLink(produto.image_license_url)} accessibilityRole="link">
          {produto.image_license}
        </Text>
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { width: '100%', marginBottom: 10 },
  imagem: {
    width: '100%',
    height: 156,
    borderRadius: 12,
    backgroundColor: cores.fundo,
  },
  semImagem: { alignItems: 'center', justifyContent: 'center' },
  textoSemImagem: { color: cores.cinza, fontSize: 12 },
  credito: { color: cores.cinza, fontSize: 10, lineHeight: 14, marginTop: 5 },
});
