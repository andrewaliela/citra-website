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
      "CitraOS is an independent project page. It has no accounts and collects no personal data. The only measurement is Google Analytics, and it loads only if you accept.",
    sections: [
      { heading: "What this site processes", body: "Nothing beyond the request your browser makes and the analytics choice you make. There is no account, form, upload or newsletter." },
      { heading: "Analytics and consent", body: "If you accept analytics, Google Analytics measures aggregate visits. If you decline, no analytics request is made. The choice is stored in your browser and can be changed by clearing site data." },
      { heading: "Storage in your browser", body: "The only values stored are your analytics choice and your theme preference. Neither is sent anywhere else." },
      { heading: "Contact", body: "For this project, contact Andrew Aliela through the founder site. The source is published on GitHub." },
      { heading: "Personal data on the founder site", body: "If you are looking for the privacy notice that covers andrewaliela.com and its contact forms, read the notice on that site." },
    ],
  },
  sw: {
    title: "Sera ya faragha",
    intro:
      "CitraOS ni ukurasa huru wa mradi. Hauna akaunti na haukusanyi data binafsi. Kipimo pekee ni Google Analytics, na hupakiwa tu ukikubali.",
    sections: [
      { heading: "Kinachoshughulikiwa hapa", body: "Hakuna zaidi ya ombi linalotuma kivinjari chako na chaguo la uchambuzi unalofanya. Hakuna akaunti, fomu, upakiaji au jarida." },
      { heading: "Uchambuzi na idhini", body: "Ukikubali uchambuzi, Google Analytics hupima ziara kwa jumla. Ukikataa, hakuna ombi la uchambuzi linalotumwa. Chaguo huhifadhiwa kwenye kivinjari chako." },
      { heading: "Uhifadhi kwenye kivinjari", body: "Thamani zinazohifadhiwa ni chaguo lako la uchambuzi na mapendeleo ya mandhari. Hakuna kinachotumwa mahali pengine." },
      { heading: "Mawasiliano", body: "Kwa mradi huu, wasiliana na Andrew Aliela kupitia tovuti ya mwanzilishi. Chanzo kimechapishwa kwenye GitHub." },
      { heading: "Data binafsi kwenye tovuti ya mwanzilishi", body: "Ikiwa unatafuta sera ya faragha inayohusu andrewaliela.com na fomu zake, soma sera kwenye tovuti hiyo." },
    ],
  },
  fr: {
    title: "Notice de confidentialite",
    intro:
      "CitraOS est une page de projet independante. Elle n'a pas de comptes et ne collecte aucune donnee personnelle. La seule mesure est Google Analytics, chargee uniquement si vous acceptez.",
    sections: [
      { heading: "Ce que ce site traite", body: "Rien de plus que la requete de votre navigateur et le choix d'analyse que vous faites. Il n'y a ni compte, ni formulaire, ni envoi, ni newsletter." },
      { heading: "Analyse et consentement", body: "Si vous acceptez l'analyse, Google Analytics mesure les visites agregees. Si vous refusez, aucune requete d'analyse n'est faite. Le choix est stocke dans votre navigateur." },
      { heading: "Stockage dans le navigateur", body: "Seuls votre choix d'analyse et votre preference de theme sont stockes. Rien n'est envoye ailleurs." },
      { heading: "Contact", body: "Pour ce projet, contactez Andrew Aliela via le site du fondateur. Le code source est publie sur GitHub." },
      { heading: "Donnees personnelles sur le site du fondateur", body: "Pour la notice qui couvre andrewaliela.com et ses formulaires, lisez la notice sur ce site." },
    ],
  },
  es: {
    title: "Aviso de privacidad",
    intro:
      "CitraOS es una pagina de proyecto independiente. No tiene cuentas y no recoge datos personales. La unica medicion es Google Analytics, y solo se carga si usted acepta.",
    sections: [
      { heading: "Que procesa este sitio", body: "Nada mas alla de la peticion de su navegador y la eleccion de analitica que hace. No hay cuenta, formulario, envio ni boletin." },
      { heading: "Analitica y consentimiento", body: "Si acepta la analitica, Google Analytics mide visitas agregadas. Si la rechaza, no se hace ninguna peticion de analitica. La eleccion se guarda en su navegador." },
      { heading: "Almacenamiento en el navegador", body: "Solo se guardan su eleccion de analitica y su preferencia de tema. Nada se envia a otro lugar." },
      { heading: "Contacto", body: "Para este proyecto, contacte con Andrew Aliela a traves del sitio del fundador. El codigo esta publicado en GitHub." },
      { heading: "Datos personales en el sitio del fundador", body: "Si busca el aviso que cubre andrewaliela.com y sus formularios, lea el aviso en ese sitio." },
    ],
  },
  de: {
    title: "Datenschutzhinweis",
    intro:
      "CitraOS ist eine unabhaengige Projektseite. Sie hat keine Konten und erhebt keine personenbezogenen Daten. Die einzige Messung ist Google Analytics, und sie laedt nur, wenn Sie zustimmen.",
    sections: [
      { heading: "Was diese Seite verarbeitet", body: "Nichts ausser der Anfrage Ihres Browsers und Ihrer Analyse-Entscheidung. Es gibt kein Konto, kein Formular, keinen Upload und keinen Newsletter." },
      { heading: "Analyse und Einwilligung", body: "Wenn Sie Analyse akzeptieren, misst Google Analytics aggregierte Besuche. Wenn Sie ablehnen, wird keine Analyse-Anfrage gestellt. Die Entscheidung wird in Ihrem Browser gespeichert." },
      { heading: "Speicherung im Browser", body: "Gespeichert werden nur Ihre Analyse-Entscheidung und Ihre Theme-Einstellung. Nichts wird anderswohin gesendet." },
      { heading: "Kontakt", body: "Fuer dieses Projekt kontaktieren Sie Andrew Aliela ueber die Seite des Gruenders. Der Quellcode ist auf GitHub veroeffentlicht." },
      { heading: "Personenbezogene Daten auf der Gruendersseite", body: "Wenn Sie den Hinweis fuer andrewaliela.com und seine Formulare suchen, lesen Sie den Hinweis auf dieser Seite." },
    ],
  },
  ja: {
    title: "プライバシー通知",
    intro:
      "CitraOS は独立したプロジェクトページです。アカウントはなく、個人データを収集しません。計測は Google Analytics のみで、同意した場合にだけ読み込まれます。",
    sections: [
      { heading: "このサイトが処理するもの", body: "ブラウザのリクエストと、あなたが選んだ分析の同意以外は何も処理しません。アカウント、フォーム、アップロード、ニュースレターはありません。" },
      { heading: "分析と同意", body: "分析に同意すると、Google Analytics が集計された訪問を計測します。拒否した場合、分析リクエストは送られません。選択はブラウザに保存されます。" },
      { heading: "ブラウザ内の保存", body: "保存されるのは分析の選択とテーマ設定だけです。他の場所には送信されません。" },
      { heading: "連絡先", body: "このプロジェクトについては、創業者サイトから Andrew Aliela に連絡してください。ソースは GitHub で公開されています。" },
      { heading: "創業者サイトの個人データ", body: "andrewaliela.com とそのフォームを対象とする通知は、そのサイトの通知をご覧ください。" },
    ],
  },
  pt: {
    title: "Aviso de privacidade",
    intro:
      "CitraOS e uma pagina de projeto independente. Nao tem contas e nao recolhe dados pessoais. A unica medicao e o Google Analytics, e so carrega se aceitar.",
    sections: [
      { heading: "O que este site processa", body: "Nada alem do pedido do seu navegador e da escolha de analitica que faz. Nao ha conta, formulario, envio ou newsletter." },
      { heading: "Analitica e consentimento", body: "Se aceitar analitica, o Google Analytics mede visitas agregadas. Se recusar, nenhum pedido de analitica e feito. A escolha fica guardada no seu navegador." },
      { heading: "Armazenamento no navegador", body: "Apenas a sua escolha de analitica e a preferencia de tema sao guardadas. Nada e enviado para outro lugar." },
      { heading: "Contacto", body: "Para este projeto, contacte Andrew Aliela atraves do site do fundador. O codigo esta publicado no GitHub." },
      { heading: "Dados pessoais no site do fundador", body: "Se procura o aviso que cobre andrewaliela.com e os seus formularios, leia o aviso nesse site." },
    ],
  },
};
