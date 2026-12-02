import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Alert,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Switch,
  TextInput,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import IconeBootstrap from '../componentes/IconeBootstrap';
import Botao from '../componentes/Botao';
import CampoTexto from '../componentes/CampoTexto';
import { api } from '../servicos/api';
import { cores } from '../theme/cores';

export default function PerfilScreen({ navigation }) {
  const [foto, setFoto] = useState(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cepPadrao, setCepPadrao] = useState('');
  const [alertasPreco, setAlertasPreco] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [salvandoCep, setSalvandoCep] = useState(false);
  const [salvandoAlertas, setSalvandoAlertas] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    api.obterConta()
      .then((conta) => {
        setNome(conta.name);
        setEmail(conta.email);
        setCepPadrao(conta.default_postal_code || '');
        setAlertasPreco(conta.price_alerts_enabled);
      })
      .catch((erroApi) => setErro(erroApi.message))
      .finally(() => setCarregando(false));
  }, []);

  async function salvarPerfil() {
    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim();

    if (nomeLimpo.length < 3) {
      setErro('Informe um nome com pelo menos 3 caracteres.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
      setErro('Digite um e-mail válido, por exemplo: nome@exemplo.com.');
      return;
    }

    setSalvando(true);
    setErro('');
    try {
      const conta = await api.atualizarConta({ nome: nomeLimpo, email: emailLimpo });
      setNome(conta.name);
      setEmail(conta.email);
      Alert.alert('Perfil atualizado', 'Seus dados foram salvos com sucesso.');
    } catch (erroApi) {
      setErro(erroApi.message);
    } finally {
      setSalvando(false);
    }
  }

  async function salvarCep() {
    const cepLimpo = cepPadrao.replace(/\D/g, '');
    if (cepLimpo && cepLimpo.length !== 8) {
      setErro('Informe um CEP válido com 8 números.');
      return;
    }

    setSalvandoCep(true);
    setErro('');
    try {
      const conta = await api.atualizarConta({ cepPadrao: cepLimpo });
      setCepPadrao(conta.default_postal_code);
      Alert.alert('CEP salvo', 'Seu CEP padrão foi atualizado.');
    } catch (erroApi) {
      setErro(erroApi.message);
    } finally {
      setSalvandoCep(false);
    }
  }

  async function alterarAlertasPreco(ativado) {
    setSalvandoAlertas(true);
    setErro('');
    try {
      const conta = await api.atualizarConta({ alertasPreco: ativado });
      setAlertasPreco(conta.price_alerts_enabled);
    } catch (erroApi) {
      setErro(erroApi.message);
    } finally {
      setSalvandoAlertas(false);
    }
  }

  function confirmarExclusao() {
    Alert.alert('Excluir conta', 'Esta ação não pode ser desfeita. Deseja excluir sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.excluirConta();
            navigation.getParent()?.replace('Login');
          } catch (erroApi) {
            Alert.alert('Não foi possível excluir a conta', erroApi.message);
          }
        },
      },
    ]);
  }

  function confirmarSaida() {
    Alert.alert('Sair da conta', 'Você continuará cadastrado e poderá entrar novamente.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: sair },
    ]);
  }

  async function sair() {
    try {
      await api.sair();
      navigation.getParent()?.replace('Login');
    } catch (erroApi) {
      Alert.alert('Não foi possível sair', 'Tente novamente. Verifique sua conexão com a API.', [{ text: 'OK' }]);
    }
  }

  async function escolherFoto() {
    if (Platform.OS === 'web') {
      await escolherDaGaleria();
      return;
    }

    Alert.alert('Foto de perfil', 'Como você quer adicionar a foto?', [
      { text: 'Tirar foto agora', onPress: tirarFoto },
      { text: 'Escolher da galeria', onPress: escolherDaGaleria },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  }

  async function tirarFoto() {
    try {
      const permissao = await ImagePicker.requestCameraPermissionsAsync();

      if (!permissao.granted) {
        Alert.alert('Permissão necessária', 'Precisamos da câmera para tirar sua foto.');
        return;
      }

      const resultado = await ImagePicker.launchCameraAsync({ quality: 0.6, allowsEditing: true });

      if (!resultado.canceled) {
        setFoto(resultado.assets[0].uri);
      }
    } catch (erroImagem) {
      setErro(erroImagem.message);
    }
  }

  async function escolherDaGaleria() {
    setErro('');
    try {
      const resultado = await ImagePicker.launchImageLibraryAsync({ quality: 0.6, allowsEditing: true });

      if (!resultado.canceled) {
        setFoto(resultado.assets[0].uri);
      }
    } catch (erroImagem) {
      setErro(erroImagem.message);
    }
  }

  if (carregando) {
    return <View style={estilos.carregando}><ActivityIndicator color={cores.verde} /></View>;
  }

  return (
    <ScrollView
      style={estilos.scroll}
      contentContainerStyle={estilos.tela}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity style={estilos.areaFoto} onPress={escolherFoto} activeOpacity={0.8}>
        {foto ? (
          <Image source={{ uri: foto }} style={estilos.foto} />
        ) : (
          <View style={estilos.fotoVazia}>
            <IconeBootstrap nome="camera" tamanho={28} cor={cores.cinza} />
          </View>
        )}
        <Text style={estilos.trocarFoto}>Trocar foto</Text>
      </TouchableOpacity>

      <Text style={estilos.nome}>{nome}</Text>
      <Text style={estilos.email}>{email}</Text>

      {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
      <View style={estilos.formulario}>
        <CampoTexto label="Nome" valor={nome} aoMudar={setNome} />
        <CampoTexto label="E-mail" valor={email} aoMudar={setEmail} tipoTeclado="email-address" />
        <Botao texto="Salvar alterações" aoPressionar={salvarPerfil} carregando={salvando} />
      </View>
      <View style={estilos.opcoes}>
        <TouchableOpacity
          style={estilos.opcao}
          onPress={() => navigation.navigate('Lista')}
          accessibilityRole="button"
        >
          <View style={estilos.linhaOpcao}>
            <IconeBootstrap nome="caixa" tamanho={17} cor={cores.verde} style={estilos.iconeOpcao} />
            <View style={estilos.textoOpcao}>
              <Text style={estilos.opcaoTexto}>Minhas listas salvas</Text>
              <Text style={estilos.descricaoOpcao}>Acesse seus produtos guardados para comprar.</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={estilos.opcao}>
          <View style={estilos.linhaOpcao}>
            <IconeBootstrap nome="sino" tamanho={17} cor={cores.verde} style={estilos.iconeOpcao} />
            <View style={estilos.textoOpcao}>
              <Text style={estilos.opcaoTexto}>Alertas de preço</Text>
              <Text style={estilos.descricaoOpcao}>Preferência salva; notificações ainda não são enviadas.</Text>
            </View>
            <Switch
              value={alertasPreco}
              onValueChange={alterarAlertasPreco}
              disabled={salvandoAlertas}
              accessibilityLabel="Ativar alertas de preço"
              trackColor={{ false: cores.cinzaClaro, true: cores.verde }}
            />
          </View>
        </View>
        <View style={estilos.opcao}>
          <View>
            <View style={estilos.linhaOpcao}>
              <IconeBootstrap nome="localizacao" tamanho={17} cor={cores.verde} style={estilos.iconeOpcao} />
              <Text style={estilos.opcaoTexto}>CEP padrão</Text>
            </View>
            <Text style={estilos.descricaoOpcao}>CEP guardado no perfil para futuras consultas de frete.</Text>
            <View style={estilos.linhaCep}>
              <TextInput
                style={estilos.campoCep}
                value={cepPadrao}
                onChangeText={(valor) => setCepPadrao(valor.replace(/\D/g, '').slice(0, 8))}
                placeholder="Digite os 8 números"
                placeholderTextColor={cores.cinza}
                keyboardType="numeric"
                maxLength={8}
                accessibilityLabel="CEP padrão"
              />
              <View style={estilos.botaoCep}>
                <Botao
                  texto="Salvar CEP"
                  aoPressionar={salvarCep}
                  carregando={salvandoCep}
                />
              </View>
            </View>
          </View>
        </View>
      </View>

      <Botao texto="Excluir minha conta" variante="secundario" aoPressionar={confirmarExclusao} />
      <Botao texto="Sair" variante="secundario" aoPressionar={confirmarSaida} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: cores.fundo },
  tela: {
    flexGrow: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 760 : undefined,
    alignSelf: 'center',
    backgroundColor: cores.fundo,
    paddingHorizontal: Platform.OS === 'web' ? 32 : 20,
    paddingTop: Platform.OS === 'web' ? 96 : 24,
    alignItems: 'center',
  },
  areaFoto: { alignItems: 'center', marginBottom: 16 },
  foto: { width: 96, height: 96, borderRadius: 48, marginBottom: 8 },
  fotoVazia: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: cores.branco,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  trocarFoto: { fontSize: 12.5, color: cores.verdeEscuro, fontWeight: '600' },
  nome: { fontSize: 18, fontWeight: '800', color: cores.grafite },
  email: { fontSize: 13, color: cores.cinza, marginBottom: 24 },
  opcoes: { width: '100%', marginBottom: 24 },
  opcao: { backgroundColor: cores.branco, borderRadius: 12, padding: 16, marginBottom: 8 },
  opcaoTexto: { fontSize: 14, color: cores.grafite, fontWeight: '600' },
  textoOpcao: { flex: 1 },
  descricaoOpcao: { color: cores.cinza, fontSize: 12, lineHeight: 17, marginTop: 4 },
  linhaOpcao: { flexDirection: 'row', alignItems: 'center' },
  iconeOpcao: { marginRight: 10 },
  linhaCep: { marginTop: 12 },
  botaoCep: { marginTop: 4 },
  campoCep: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: cores.cinzaClaro,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    backgroundColor: cores.branco,
    color: cores.grafite,
  },
  carregando: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: cores.fundo },
  formulario: { width: '100%', marginBottom: 16 },
  erro: { color: cores.vermelho, fontSize: 13, marginBottom: 12, textAlign: 'center' },
});
