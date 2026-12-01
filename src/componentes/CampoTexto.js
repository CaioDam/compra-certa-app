import { View, Text, TextInput, StyleSheet } from 'react-native';
import { cores } from '../theme/cores';

export default function CampoTexto({
  label,
  valor,
  aoMudar,
  erro,
  placeholder,
  senha = false,
  tipoTeclado = 'default',
}) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.label}>{label}</Text>
      <TextInput
        style={[estilos.input, erro ? estilos.inputComErro : null]}
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={cores.cinza}
        secureTextEntry={senha}
        keyboardType={tipoTeclado}
        autoCapitalize="none"
        accessible
        accessibilityLabel={label}
        accessibilityHint={erro || placeholder}
        accessibilityState={{ invalid: Boolean(erro) }}
      />
      {erro ? <Text style={estilos.textoErro} accessibilityLiveRegion="polite">{erro}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    color: cores.grafite,
    marginBottom: 7,
    fontWeight: '600',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: cores.cinzaClaro,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: cores.branco,
    color: cores.grafite,
  },
  inputComErro: {
    borderColor: cores.vermelho,
  },
  textoErro: {
    color: cores.vermelho,
    fontSize: 12,
    marginTop: 4,
  },
});
