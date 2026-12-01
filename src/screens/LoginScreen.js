import { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import CampoTexto from '../componentes/CampoTexto';
import Botao from '../componentes/Botao';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function LoginScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const telaWebAmpla = Platform.OS === 'web' && width >= 1024;
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});
  const [carregando, setCarregando] = useState(false);

  function validar() {
    const novosErros = {};

    if (!email.trim()) {
      novosErros.email = 'Digite seu e-mail';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      novosErros.email = 'E-mail inválido';
    }

    if (!senha) {
      novosErros.senha = 'Digite sua senha';
    } else if (senha.length < 6) {
      novosErros.senha = 'A senha precisa ter no mínimo 6 caracteres';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function entrar() {
    if (!validar()) return;

    setCarregando(true);
    try {
      await api.entrar(email.trim(), senha);
      navigation.replace('Abas');
    } catch (erro) {
      setErros({ geral: erro.message });
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView style={estilos.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[
          estilos.conteudo,
          telaWebAmpla ? estilos.conteudoWeb : null,
          Platform.OS === 'web' && !telaWebAmpla ? estilos.conteudoWebCompacto : null,
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {telaWebAmpla ? (
          <View style={estilos.painelWeb}>
            <Text style={estilos.seloWeb}>COMPRA CERTA</Text>
            <Text style={estilos.tituloPainelWeb}>Boas escolhas começam com uma boa comparação.</Text>
            <Text style={estilos.textoPainelWeb}>
              Organize seus produtos, acompanhe suas listas e compare ofertas em um só lugar.
            </Text>
            <View style={estilos.destaqueWeb}>
              <Text style={estilos.destaqueTextoWeb}>Mais clareza para escolher. Mais confiança para comprar.</Text>
            </View>
          </View>
        ) : null}

        <View style={Platform.OS === 'web' ? estilos.cartaoWeb : null}>
          <Image source={require('../../assets/logo.png')} style={estilos.logo} />
          <Text style={estilos.titulo}>Compra Certa</Text>
          <Text style={estilos.subtitulo}>A compra mais inteligente</Text>

          <View style={estilos.formulario}>
            <CampoTexto
              label="E-mail"
              valor={email}
              aoMudar={setEmail}
              placeholder="seuemail@exemplo.com"
              erro={erros.email}
              tipoTeclado="email-address"
            />
            <CampoTexto
              label="Senha"
              valor={senha}
              aoMudar={setSenha}
              placeholder="Digite sua senha"
              erro={erros.senha}
              senha
            />

            {erros.geral ? <Text style={estilos.erroGeral}>{erros.geral}</Text> : null}
            <Text style={estilos.link} onPress={() => navigation.navigate('EsqueceuSenha')}>
              Esqueceu a senha?
            </Text>
            <Botao texto="Entrar" aoPressionar={entrar} carregando={carregando} />
            <Botao
              texto="Criar uma conta"
              variante="secundario"
              aoPressionar={() => navigation.navigate('Cadastro')}
            />
            <Text style={estilos.linkArquitetura} onPress={() => navigation.navigate('SystemDesign')}>
              Conheça a arquitetura do sistema
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 28, paddingVertical: 40 },
  conteudoWeb: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 48,
    paddingVertical: 64,
  },
  conteudoWebCompacto: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    alignItems: 'center',
  },
  painelWeb: { flex: 1, maxWidth: 480, paddingRight: 36 },
  seloWeb: {
    color: cores.verdeEscuro,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 18,
  },
  tituloPainelWeb: {
    color: cores.grafite,
    fontSize: 42,
    fontWeight: '800',
    lineHeight: 50,
    maxWidth: 460,
  },
  textoPainelWeb: { color: cores.cinza, fontSize: 16, lineHeight: 25, marginTop: 16, maxWidth: 420 },
  destaqueWeb: {
    backgroundColor: cores.verdeClaro,
    borderRadius: 16,
    padding: 18,
    marginTop: 28,
    maxWidth: 400,
  },
  destaqueTextoWeb: { color: cores.verdeEscuro, fontSize: 14, fontWeight: '700', lineHeight: 21 },
  cartaoWeb: {
    width: 420,
    maxWidth: '100%',
    backgroundColor: cores.branco,
    borderColor: cores.cinzaClaro,
    borderWidth: 1,
    borderRadius: 24,
    padding: 32,
    ...(Platform.OS === 'web' ? { boxShadow: '0px 12px 36px rgba(25, 48, 41, 0.10)' } : {}),
  },
  logo: {
    width: Platform.OS === 'web' ? 68 : 84,
    height: Platform.OS === 'web' ? 68 : 84,
    alignSelf: 'center',
    borderRadius: 20,
    marginBottom: 14,
  },
  titulo: { fontSize: 26, fontWeight: '800', color: cores.grafite, textAlign: 'center' },
  subtitulo: { fontSize: 13, color: cores.verde, textAlign: 'center', marginTop: 4, marginBottom: 32 },
  formulario: { width: '100%' },
  link: { color: cores.verdeEscuro, fontSize: 14, fontWeight: '600', textAlign: 'right', marginBottom: 10 },
  linkArquitetura: { color: cores.cinza, fontSize: 13, textAlign: 'center', marginTop: 18 },
  erroGeral: { color: cores.vermelho, fontSize: 13, marginBottom: 8 },
});
