import type { Locale } from "./i18n";

export type PrivacyCopy = {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  en: {
    title: "Privacy notice",
    intro:
      "CitraOS is an independent project page. It has no accounts, collects no personal data and uses no third-party analytics.",
    sections: [
      { heading: "What this site processes", body: "Nothing beyond the request your browser makes and the analytics choice you make. There is no account, form, upload or newsletter." },
      { heading: "Analytics and consent", body: "This site sets no cookies for measurement and makes no analytics request." },
      { heading: "Storage in your browser", body: "The only values stored are your analytics choice and your theme preference. Neither is sent anywhere else." },
      { heading: "Contact", body: "For this project, contact Andrew Aliela through the founder site. The source code is available from the author on request." },
      { heading: "Personal data on the founder site", body: "If you are looking for the privacy notice that covers andrewaliela.com and its contact forms, read the notice on that site." },
    ],
  },
  sw: {
    title: "Sera ya faragha",
    intro:
      "CitraOS ni ukurasa huru wa mradi. Hauna akaunti, haukusanyi data binafsi na hautumii uchambuzi wa wahusika wengine.",
    sections: [
      { heading: "Kinachoshughulikiwa hapa", body: "Hakuna zaidi ya ombi linalotuma kivinjari chako na chaguo la uchambuzi unalofanya. Hakuna akaunti, fomu, upakiaji au jarida." },
      { heading: "Uchambuzi na idhini", body: "Tovuti hii haiweki vidakuzi vya upimaji na haitumi ombi la uchambuzi." },
      { heading: "Uhifadhi kwenye kivinjari", body: "Thamani zinazohifadhiwa ni chaguo lako la uchambuzi na mapendeleo ya mandhari. Hakuna kinachotumwa mahali pengine." },
      { heading: "Mawasiliano", body: "Kwa mradi huu, wasiliana na Andrew Aliela kupitia tovuti ya mwanzilishi. Msimbo wa chanzo unapatikana kwa mwandishi kwa ombi." },
      { heading: "Data binafsi kwenye tovuti ya mwanzilishi", body: "Ikiwa unatafuta sera ya faragha inayohusu andrewaliela.com na fomu zake, soma sera kwenye tovuti hiyo." },
    ],
  },
  fr: {
    title: "Notice de confidentialite",
    intro:
      "CitraOS est une page de projet indépendante. Elle n'a pas de comptes, ne collecte aucune donnée personnelle et n'utilise aucune analyse tierce.",
    sections: [
      { heading: "Ce que ce site traite", body: "Rien de plus que la requete de votre navigateur et le choix d'analyse que vous faites. Il n'y a ni compte, ni formulaire, ni envoi, ni newsletter." },
      { heading: "Analyse et consentement", body: "Ce site ne dépose aucun cookie de mesure et n'envoie aucune requête d'analyse." },
      { heading: "Stockage dans le navigateur", body: "Seuls votre choix d'analyse et votre preference de theme sont stockes. Rien n'est envoye ailleurs." },
      { heading: "Contact", body: "Pour ce projet, contactez Andrew Aliela via le site du fondateur. Le code source est disponible auprès de l'auteur sur demande." },
      { heading: "Donnees personnelles sur le site du fondateur", body: "Pour la notice qui couvre andrewaliela.com et ses formulaires, lisez la notice sur ce site." },
    ],
  },
  es: {
    title: "Aviso de privacidad",
    intro:
      "CitraOS es una página de proyecto independiente. No tiene cuentas, no recoge datos personales y no utiliza análisis de terceros.",
    sections: [
      { heading: "Que procesa este sitio", body: "Nada mas alla de la peticion de su navegador y la eleccion de analitica que hace. No hay cuenta, formulario, envio ni boletin." },
      { heading: "Analitica y consentimiento", body: "Este sitio no usa cookies de medición ni realiza peticiones de analítica." },
      { heading: "Almacenamiento en el navegador", body: "Solo se guardan su eleccion de analitica y su preferencia de tema. Nada se envia a otro lugar." },
      { heading: "Contacto", body: "Para este proyecto, contacte con Andrew Aliela a través del sitio del fundador. El código fuente está disponible del autor previa solicitud." },
      { heading: "Datos personales en el sitio del fundador", body: "Si busca el aviso que cubre andrewaliela.com y sus formularios, lea el aviso en ese sitio." },
    ],
  },
  de: {
    title: "Datenschutzhinweis",
    intro:
      "CitraOS ist eine unabhaengige Projektseite. Sie hat keine Konten, erhebt keine personenbezogenen Daten und verwendet keine Analyse von Drittanbietern.",
    sections: [
      { heading: "Was diese Seite verarbeitet", body: "Nichts ausser der Anfrage Ihres Browsers und Ihrer Analyse-Entscheidung. Es gibt kein Konto, kein Formular, keinen Upload und keinen Newsletter." },
      { heading: "Analyse und Einwilligung", body: "Diese Seite setzt keine Mess-Cookies und stellt keine Analyse-Anfrage." },
      { heading: "Speicherung im Browser", body: "Gespeichert werden nur Ihre Analyse-Entscheidung und Ihre Theme-Einstellung. Nichts wird anderswohin gesendet." },
      { heading: "Kontakt", body: "Für dieses Projekt kontaktieren Sie Andrew Aliela über die Seite des Gründers. Der Quellcode ist auf Anfrage beim Autor erhältlich." },
      { heading: "Personenbezogene Daten auf der Gruendersseite", body: "Wenn Sie den Hinweis fuer andrewaliela.com und seine Formulare suchen, lesen Sie den Hinweis auf dieser Seite." },
    ],
  },
  ja: {
    title: "プライバシー通知",
    intro:
      "CitraOS は独立したプロジェクトページです。アカウントはなく、個人データを収集せず、第三者による分析も使用しません。",
    sections: [
      { heading: "このサイトが処理するもの", body: "ブラウザのリクエストと、あなたが選んだ分析の同意以外は何も処理しません。アカウント、フォーム、アップロード、ニュースレターはありません。" },
      { heading: "分析と同意", body: "このサイトは計測用の Cookie を設定せず、分析リクエストも送信しません。" },
      { heading: "ブラウザ内の保存", body: "保存されるのは分析の選択とテーマ設定だけです。他の場所には送信されません。" },
      { heading: "連絡先", body: "このプロジェクトについては、創業者サイトから Andrew Aliela に連絡してください。ソースコードは著者への依頼で入手できます。" },
      { heading: "創業者サイトの個人データ", body: "andrewaliela.com とそのフォームを対象とする通知は、そのサイトの通知をご覧ください。" },
    ],
  },
  pt: {
    title: "Aviso de privacidade",
    intro:
      "CitraOS é uma página de projeto independente. Não tem contas, não recolhe dados pessoais e não usa análises de terceiros.",
    sections: [
      { heading: "O que este site processa", body: "Nada alem do pedido do seu navegador e da escolha de analitica que faz. Nao ha conta, formulario, envio ou newsletter." },
      { heading: "Analitica e consentimento", body: "Este site não usa cookies de medição nem faz pedidos de análise." },
      { heading: "Armazenamento no navegador", body: "Apenas a sua escolha de analitica e a preferencia de tema sao guardadas. Nada e enviado para outro lugar." },
      { heading: "Contacto", body: "Para este projeto, contacte Andrew Aliela através do site do fundador. O código fonte está disponível junto do autor mediante pedido." },
      { heading: "Dados pessoais no site do fundador", body: "Se procura o aviso que cobre andrewaliela.com e os seus formularios, leia o aviso nesse site." },
    ],
  },
};
