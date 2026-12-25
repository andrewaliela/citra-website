import type { Locale } from "./i18n";

export type PrivacyCopy = {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  "en": {
    "title": "Privacy notice",
    "intro": "CitraOS is an independent project page. It has no accounts, no forms and no third-party analytics.",
    "sections": [
      {
        "heading": "What this site processes",
        "body": "Nothing beyond the request your browser makes and the analytics choice you make. There is no account, form, upload or newsletter."
      },
      {
        "heading": "Analytics and consent",
        "body": "This site loads a first-party telemetry script that sends page views without query strings, Web Vitals and script errors to metrics.raven-innovations-ltd.com only when your browser does not send Do Not Track. It sets no cookies, stores nothing in your browser, sends no identifier and never runs on legal pages. Web Vitals are kept 30 days and error groups 90 days. There are no third-party analytics or advertising trackers."
      },
      {
        "heading": "Storage in your browser",
        "body": "The only value stored in your browser is your theme preference. It is never sent anywhere else."
      },
      {
        "heading": "Contact",
        "body": "For this project, contact Andrew Aliela at andrew@andrewaliela.com. The source code is at https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Personal data on the founder site",
        "body": "If you are looking for the privacy notice that covers andrewaliela.com and its contact forms, read the notice on that site."
      }
    ]
  },
  "sw": {
    "title": "Sera ya faragha",
    "intro": "CitraOS ni ukurasa huru wa mradi. Hauna akaunti, fomu wala uchambuzi wa wahusika wengine.",
    "sections": [
      {
        "heading": "Kinachoshughulikiwa hapa",
        "body": "Hakuna zaidi ya ombi linalotuma kivinjari chako na chaguo la uchambuzi unalofanya. Hakuna akaunti, fomu, upakiaji au jarida."
      },
      {
        "heading": "Uchambuzi na idhini",
        "body": "Tovuti hii hupakia script ya telemetry ya wahusika wa kwanza inayotuma michango ya kurasa bila sehemu za hoja, Vitals za wavuti na makosa ya script kwa metrics.raven-innovations-ltd.com wakati kivinjari chako hakikutuma Do Not Track pekee. Haiweki cookies, haihifadhi kitu kwenye kivinjari chako, haitumi kitambulisho, na haiendeshwi kwenye kurasa za kisheria. Vitals huhifadhiwa siku 30 na makosa siku 90. Hakuna uchambuzi wa wahusika wengine wala vifuatiliaji vya matangazo."
      },
      {
        "heading": "Uhifadhi kwenye kivinjari",
        "body": "Thamani pekee inayohifadhiwa kwenye kivinjari chako ni mapendeleo ya mandhari. Haitumwi mahali pengine."
      },
      {
        "heading": "Mawasiliano",
        "body": "Kwa mradi huu, wasiliana na Andrew Aliela kupitia andrew@andrewaliela.com. Msimbo wa chanzo uko https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Data binafsi kwenye tovuti ya mwanzilishi",
        "body": "Ikiwa unatafuta sera ya faragha inayohusu andrewaliela.com na fomu zake, soma sera kwenye tovuti hiyo."
      }
    ]
  },
  "fr": {
    "title": "Notice de confidentialite",
    "intro": "CitraOS est une page de projet indépendante. Elle n'a pas de comptes, pas de formulaires et aucune analyse tierce.",
    "sections": [
      {
        "heading": "Ce que ce site traite",
        "body": "Rien de plus que la requete de votre navigateur et le choix d'analyse que vous faites. Il n'y a ni compte, ni formulaire, ni envoi, ni newsletter."
      },
      {
        "heading": "Analyse et consentement",
        "body": "Ce site charge un script de télémétrie interne qui envoie les pages vues sans chaîne de requête, les Web Vitals et les erreurs de script à metrics.raven-innovations-ltd.com uniquement si votre navigateur n'envoie pas Do Not Track. Il ne dépose aucun cookie, ne stocke rien dans votre navigateur, n'envoie aucun identifiant et ne s'exécute jamais sur les pages légales. Les Vitals sont conservés 30 jours et les erreurs 90 jours. Aucune analyse tierce ni traceur publicitaire."
      },
      {
        "heading": "Stockage dans le navigateur",
        "body": "La seule valeur stockée dans votre navigateur est votre préférence de thème. Elle n'est jamais envoyée ailleurs."
      },
      {
        "heading": "Contact",
        "body": "Pour ce projet, contactez Andrew Aliela à andrew@andrewaliela.com. Le code source se trouve sur https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Donnees personnelles sur le site du fondateur",
        "body": "Pour la notice qui couvre andrewaliela.com et ses formulaires, lisez la notice sur ce site."
      }
    ]
  },
  "es": {
    "title": "Aviso de privacidad",
    "intro": "CitraOS es una página de proyecto independiente. No tiene cuentas, formularios ni análisis de terceros.",
    "sections": [
      {
        "heading": "Que procesa este sitio",
        "body": "Nada mas alla de la peticion de su navegador y la eleccion de analitica que hace. No hay cuenta, formulario, envio ni boletin."
      },
      {
        "heading": "Analitica y consentimiento",
        "body": "Este sitio carga un script de telemetría propio que envía vistas de página sin cadena de consulta, Web Vitals y errores de script a metrics.raven-innovations-ltd.com solo cuando su navegador no envía Do Not Track. No usa cookies, no guarda nada en su navegador, no envía identificadores y nunca se ejecuta en páginas legales. Los Vitals se guardan 30 días y los errores 90 días. No hay analítica de terceros ni rastreadores publicitarios."
      },
      {
        "heading": "Almacenamiento en el navegador",
        "body": "El único valor guardado en su navegador es su preferencia de tema. Nunca se envía a otro lugar."
      },
      {
        "heading": "Contacto",
        "body": "Para este proyecto, contacte con Andrew Aliela en andrew@andrewaliela.com. El código fuente está en https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Datos personales en el sitio del fundador",
        "body": "Si busca el aviso que cubre andrewaliela.com y sus formularios, lea el aviso en ese sitio."
      }
    ]
  },
  "de": {
    "title": "Datenschutzhinweis",
    "intro": "CitraOS ist eine unabhängige Projektseite. Sie hat keine Konten, keine Formulare und keine Analyse von Drittanbietern.",
    "sections": [
      {
        "heading": "Was diese Seite verarbeitet",
        "body": "Nichts ausser der Anfrage Ihres Browsers und Ihrer Analyse-Entscheidung. Es gibt kein Konto, kein Formular, keinen Upload und keinen Newsletter."
      },
      {
        "heading": "Analyse und Einwilligung",
        "body": "Diese Seite lädt ein eigenes Telemetrie-Skript, das Seitenaufrufe ohne Abfrageparameter, Web Vitals und Skriptfehler an metrics.raven-innovations-ltd.com sendet, nur wenn Ihr Browser kein Do Not Track sendet. Es setzt keine Cookies, speichert nichts in Ihrem Browser, sendet keine Kennung und läuft nie auf rechtlichen Seiten. Vitals werden 30 Tage, Fehler 90 Tage aufbewahrt. Es gibt keine Analysen Dritter und keine Werbetracker."
      },
      {
        "heading": "Speicherung im Browser",
        "body": "Der einzige im Browser gespeicherte Wert ist Ihre Theme-Einstellung. Sie wird nirgendwohin gesendet."
      },
      {
        "heading": "Kontakt",
        "body": "Für dieses Projekt kontaktieren Sie Andrew Aliela unter andrew@andrewaliela.com. Der Quellcode liegt unter https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Personenbezogene Daten auf der Gruendersseite",
        "body": "Wenn Sie den Hinweis fuer andrewaliela.com und seine Formulare suchen, lesen Sie den Hinweis auf dieser Seite."
      }
    ]
  },
  "ja": {
    "title": "プライバシー通知",
    "intro": "CitraOS は独立したプロジェクトページです。アカウント、フォーム、第三者の分析はありません。",
    "sections": [
      {
        "heading": "このサイトが処理するもの",
        "body": "ブラウザのリクエストと、あなたが選んだ分析の同意以外は何も処理しません。アカウント、フォーム、アップロード、ニュースレターはありません。"
      },
      {
        "heading": "分析と同意",
        "body": "このサイトは、ブラウザが Do Not Track を送らない場合に限り、クエリ文字列を除いたページビュー、Web Vitals、スクリプトエラーを metrics.raven-innovations-ltd.com に送る自社テレメトリス クリプトを読み込みます。Cookie を設定せず、ブラウザに何も保存せず、識別子を送信せず、法的ページでは実行しません。Vitals は 30 日、エラーは 90 日保持します。第三者の分析や広告トラッカーはありません。"
      },
      {
        "heading": "ブラウザ内の保存",
        "body": "ブラウザに保存されるのはテーマ設定のみです。他の場所には送信されません。"
      },
      {
        "heading": "連絡先",
        "body": "このプロジェクトについては andrew@andrewaliela.com で Andrew Aliela にご連絡ください。ソースコードは https://github.com/andrewaliela/citra にあります。"
      },
      {
        "heading": "創業者サイトの個人データ",
        "body": "andrewaliela.com とそのフォームを対象とする通知は、そのサイトの通知をご覧ください。"
      }
    ]
  },
  "pt": {
    "title": "Aviso de privacidade",
    "intro": "O CitraOS é uma página de projeto independente. Não tem contas, formulários nem análises de terceiros.",
    "sections": [
      {
        "heading": "O que este site processa",
        "body": "Nada alem do pedido do seu navegador e da escolha de analitica que faz. Nao ha conta, formulario, envio ou newsletter."
      },
      {
        "heading": "Analitica e consentimento",
        "body": "Este site carrega um script de telemetria próprio que envia visualizações de página sem cadeia de consulta, Web Vitals e erros de script para metrics.raven-innovations-ltd.com apenas quando o navegador não envia Do Not Track. Não define cookies, não guarda nada no navegador, não envia identificadores e nunca corre em páginas legais. Os Vitals são guardados 30 dias e os erros 90 dias. Não há análise de terceiros nem rastreadores publicitários."
      },
      {
        "heading": "Armazenamento no navegador",
        "body": "O único valor guardado no seu navegador é a preferência de tema. Nunca é enviado para outro lugar."
      },
      {
        "heading": "Contacto",
        "body": "Para este projeto, contacte Andrew Aliela em andrew@andrewaliela.com. O código-fonte está em https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Dados pessoais no site do fundador",
        "body": "Se procura o aviso que cobre andrewaliela.com e os seus formularios, leia o aviso nesse site."
      }
    ]
  }
};
