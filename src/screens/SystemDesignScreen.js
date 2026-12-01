import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { cores } from '../theme/cores';

const fluxoPrincipal = [
  {
    titulo: 'Aplicativo mobile',
    tecnologia: 'React Native + Expo',
    descricao: 'Telas de busca de produtos, login, perfil e navegação do Compra Certa.',
  },
  {
    titulo: 'Camada de API',
    tecnologia: 'Django REST Framework',
    descricao: 'Valida entradas, aplica permissões e coordena as operações do app.',
  },
];

const integracoes = [
  {
    titulo: 'Comparação de preços',
    tecnologia: 'Dados simulados',
    descricao: 'O backend gera ofertas determinísticas para demonstração, sem consultar lojas ou serviços externos.',
  },
  {
    titulo: 'Dúvidas sobre produtos',
    tecnologia: 'Google Gemini API',
    descricao: 'As perguntas são enviadas pelo backend usando GEMINI_API_KEY; respostas podem conter erros e não incluem preços ou estoque em tempo real.',
  },
  {
    titulo: 'Contas e persistência',
    tecnologia: 'SQLite no desenvolvimento',
    descricao: 'O backend armazena contas e produtos por usuário; senhas ficam protegidas por hash.',
  },
];

const etapas = [
  ['1', 'Cadastro ou login', 'O cadastro também registra o aceite do aviso de privacidade.'],
  ['2', 'Validação', 'O Django valida os dados e confere a senha usando o hash armazenado.'],
  ['3', 'Sessão', 'A API devolve um token; o app o envia nas próximas chamadas autenticadas.'],
  ['4', 'Dados da conta', 'A pessoa gerencia apenas seus produtos, favoritos e lista de compras.'],
];

const paleta = [
  { nome: 'Verde principal', valor: cores.verde },
  { nome: 'Verde escuro', valor: cores.verdeEscuro },
  { nome: 'Grafite', valor: cores.grafite },
  { nome: 'Fundo', valor: cores.fundo },
  { nome: 'Branco', valor: cores.branco },
  { nome: 'Cinza', valor: cores.cinza },
  { nome: 'Cinza claro', valor: cores.cinzaClaro },
  { nome: 'Vermelho', valor: cores.vermelho },
  { nome: 'Amarelo', valor: cores.amarelo },
];

const heuristicasNielsen = [
  {
    numero: '1',
    nome: 'Visibilidade do status',
    status: 'Atende',
    avaliacao: 'Exibe carregamento, erros da API e mensagens quando não há produtos ou resultados.',
  },
  {
    numero: '2',
    nome: 'Correspondência com o mundo real',
    status: 'Atende',
    avaliacao: 'Usa termos familiares como produtos, favoritos, perfil, lista de compras e melhor preço.',
  },
  {
    numero: '3',
    nome: 'Controle e liberdade',
    status: 'Atende',
    avaliacao: 'Botões Voltar e Cancelar estão disponíveis; excluir conta, excluir produto e sair pedem confirmação antes da ação.',
  },
  {
    numero: '4',
    nome: 'Consistência e padrões',
    status: 'Atende',
    avaliacao: 'Botões, campos, cores, cabeçalhos e estados reutilizam componentes e tokens visuais.',
  },
  {
    numero: '5',
    nome: 'Prevenção de erros',
    status: 'Atende',
    avaliacao: 'Cadastro, login, perfil e produto validam campos antes do envio e mostram como corrigir a entrada.',
  },
  {
    numero: '6',
    nome: 'Reconhecimento em vez de memória',
    status: 'Atende',
    avaliacao: 'As categorias, abas e nomes das ações ficam visíveis em vez de exigir memorização.',
  },
  {
    numero: '7',
    nome: 'Flexibilidade e eficiência',
    status: 'Atende',
    avaliacao: 'Pesquisa por orientação, categorias, edição, favoritos, comparação e estado vazio permitem concluir tarefas por caminhos claros.',
  },
  {
    numero: '8',
    nome: 'Design estético e minimalista',
    status: 'Atende',
    avaliacao: 'A interface separa grupos com espaçamento, hierarquia visual e cartões com pouca informação irrelevante.',
  },
  {
    numero: '9',
    nome: 'Ajuda para reconhecer e recuperar erros',
    status: 'Atende',
    avaliacao: 'Os erros indicam a entrada ou ação necessária e oferecem alternativas como cancelar, voltar ou tentar novamente.',
  },
  {
    numero: '10',
    nome: 'Ajuda e documentação',
    status: 'Atende',
    avaliacao: 'A tela System Design explica a arquitetura, segurança e componentes; o app oferece ajuda em ações críticas e mensagens de recuperação.',
  },
];

function CartaoComponente({ titulo, tecnologia, descricao }) {
  return (
    <View style={estilos.cartao}>
      <Text style={estilos.cartaoTitulo}>{titulo}</Text>
      <Text style={estilos.tecnologia}>{tecnologia}</Text>
      <Text style={estilos.descricao}>{descricao}</Text>
    </View>
  );
}

export default function SystemDesignScreen() {
  return (
    <ScrollView style={estilos.tela} contentContainerStyle={estilos.conteudo}>
      <View style={estilos.cabecalho}>
        <Text style={estilos.sobretitulo}>COMPRA CERTA · ARQUITETURA</Text>
        <Text style={estilos.titulo}>System Design</Text>
        <Text style={estilos.introducao}>
          Visão geral dos componentes, limites de responsabilidade e fluxo de autenticação do app.
        </Text>
      </View>

      <Text style={estilos.secaoTitulo}>Visão de alto nível</Text>
      {fluxoPrincipal.map((componente, indice) => (
        <View key={componente.titulo}>
          <CartaoComponente {...componente} />
          {indice < fluxoPrincipal.length - 1 ? <Text style={estilos.conector}>↓</Text> : null}
        </View>
      ))}
      <Text style={estilos.integracoesRotulo}>A API conecta-se a:</Text>
      {integracoes.map((componente) => (
        <View key={componente.titulo} style={estilos.integracao}>
          <CartaoComponente {...componente} />
        </View>
      ))}

      <Text style={estilos.secaoTitulo}>Paleta de cores</Text>
      <View style={estilos.paleta}>
        {paleta.map((cor) => (
          <View key={cor.nome} style={estilos.cor}>
            <View style={[estilos.amostra, { backgroundColor: cor.valor }]} />
            <Text style={estilos.nomeCor}>{cor.nome}</Text>
            <Text style={estilos.codigoCor}>{cor.valor}</Text>
          </View>
        ))}
      </View>

      <Text style={estilos.secaoTitulo}>Fluxo de autenticação</Text>
      <View style={estilos.cartaoFluxo}>
        {etapas.map(([numero, titulo, descricao], indice) => (
          <View key={numero} style={estilos.etapa}>
            <View style={estilos.numero}><Text style={estilos.numeroTexto}>{numero}</Text></View>
            <View style={estilos.etapaConteudo}>
              <Text style={estilos.etapaTitulo}>{titulo}</Text>
              <Text style={estilos.descricao}>{descricao}</Text>
            </View>
            {indice < etapas.length - 1 ? <View style={estilos.linha} /> : null}
          </View>
        ))}
      </View>

      <Text style={estilos.secaoTitulo}>Responsabilidades da API</Text>
      <View style={estilos.cartao}>
        <Text style={estilos.item}>• Ofertas e preços são simulados; links abrem buscas nas lojas e não representam produtos ou cotações reais.</Text>
        <Text style={estilos.item}>• Dúvidas ao Gemini usam uma chave mantida apenas no backend e têm limite de chamadas para controlar o consumo da API.</Text>
        <Text style={estilos.item}>• Autenticação por token e endpoints protegidos.</Text>
        <Text style={estilos.item}>• Produtos e favoritos separados por usuário autenticado.</Text>
        <Text style={estilos.item}>• Excluir a conta também remove os produtos associados.</Text>
        <Text style={estilos.item}>• O backend registra a data e a versão do aceite de privacidade.</Text>
        <Text style={estilos.item}>• Recuperação demonstrativa com token temporário do Django.</Text>
        <Text style={estilos.item}>• Banco SQLite local; pode ser substituído por PostgreSQL em produção.</Text>
      </View>

      <Text style={estilos.secaoTitulo}>10 heurísticas de Nielsen</Text>
      {heuristicasNielsen.map((heuristica) => (
        <View key={heuristica.numero} style={estilos.heuristica}>
          <View style={estilos.heuristicaCabecalho}>
            <View style={estilos.numeroHeuristica}><Text style={estilos.numeroHeuristicaTexto}>{heuristica.numero}</Text></View>
            <Text style={estilos.heuristicaNome}>{heuristica.nome}</Text>
          </View>
          <View style={[
            estilos.status,
            heuristica.status === 'Atende' ? estilos.statusAtende : estilos.statusParcial,
          ]}>
            <Text style={heuristica.status === 'Atende' ? estilos.statusAtendeTexto : estilos.statusParcialTexto}>{heuristica.status}</Text>
          </View>
          <Text style={estilos.avaliacao}>{heuristica.avaliacao}</Text>
        </View>
      ))}

    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  conteudo: {
    width: '100%',
    maxWidth: 1120,
    alignSelf: 'center',
    padding: Platform.OS === 'web' ? 36 : 20,
    paddingBottom: 40,
  },
  cabecalho: { marginBottom: 24 },
  sobretitulo: { color: cores.verdeEscuro, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  titulo: { color: cores.grafite, fontSize: 28, fontWeight: '800', marginTop: 6 },
  introducao: { color: cores.cinza, fontSize: 14, lineHeight: 21, marginTop: 8 },
  secaoTitulo: { color: cores.grafite, fontSize: 17, fontWeight: '700', marginTop: 8, marginBottom: 12 },
  cartao: { backgroundColor: cores.branco, borderRadius: 14, padding: 16 },
  cartaoTitulo: { color: cores.grafite, fontSize: 16, fontWeight: '700' },
  tecnologia: { color: cores.verdeEscuro, fontSize: 13, fontWeight: '600', marginTop: 4 },
  descricao: { color: cores.cinza, fontSize: 13, lineHeight: 19, marginTop: 8 },
  conector: { color: cores.verde, fontSize: 20, fontWeight: '700', textAlign: 'center', height: 34, textAlignVertical: 'center' },
  integracoesRotulo: { color: cores.cinza, fontSize: 13, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  integracao: { marginBottom: 10 },
  paleta: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 },
  cor: { width: '31%', backgroundColor: cores.branco, borderRadius: 10, padding: 10, marginBottom: 8 },
  amostra: { height: 34, borderRadius: 6, borderWidth: 1, borderColor: cores.cinzaClaro, marginBottom: 7 },
  nomeCor: { color: cores.grafite, fontSize: 11, fontWeight: '700' },
  codigoCor: { color: cores.cinza, fontSize: 10, marginTop: 2 },
  cartaoFluxo: { backgroundColor: cores.branco, borderRadius: 14, padding: 16 },
  etapa: { flexDirection: 'row', position: 'relative', paddingBottom: 18 },
  numero: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: cores.verde,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  numeroTexto: { color: cores.branco, fontSize: 13, fontWeight: '700' },
  etapaConteudo: { flex: 1, paddingBottom: 4 },
  etapaTitulo: { color: cores.grafite, fontSize: 14, fontWeight: '700' },
  linha: { position: 'absolute', top: 28, bottom: 0, left: 13, width: 2, backgroundColor: cores.cinzaClaro },
  item: { color: cores.grafite, fontSize: 13, lineHeight: 20, marginBottom: 8 },
  heuristica: {
    backgroundColor: cores.branco,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  heuristicaCabecalho: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  numeroHeuristica: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: cores.grafite,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  numeroHeuristicaTexto: { color: cores.branco, fontSize: 12, fontWeight: '800' },
  heuristicaNome: { flex: 1, color: cores.grafite, fontSize: 14, fontWeight: '700' },
  status: { alignSelf: 'flex-start', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 7 },
  statusAtende: { backgroundColor: '#DDF4E9' },
  statusParcial: { backgroundColor: '#FFF1CC' },
  statusAtendeTexto: { color: cores.verdeEscuro, fontSize: 11, fontWeight: '800' },
  statusParcialTexto: { color: '#7A5A00', fontSize: 11, fontWeight: '800' },
  avaliacao: { color: cores.cinza, fontSize: 12, lineHeight: 18 },
});
