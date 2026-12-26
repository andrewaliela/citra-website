import type { Locale } from "./i18n";

export type PrivacyCopy = {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
};

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  "en": {
    "title": "Privacy notice",
    "intro": "CitraOS is an independent project page. It has no accounts, no forms, no cookies and no analytics.",
    "sections": [
      {
        "heading": "What this site processes",
        "body": "Only the request your browser makes to load the page, including the standard request details handled by the web server. There is no account, form, upload or newsletter."
      },
      {
        "heading": "Analytics and tracking",
        "body": "This site runs no analytics, telemetry, advertising or third-party tracking scripts, and sets no cookies."
      },
      {
        "heading": "Storage in your browser",
        "body": "This site stores nothing in your browser."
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
    "intro": "CitraOS ni ukurasa huru wa mradi. Hauna akaunti, fomu, cookies wala uchambuzi.",
    "sections": [
      {
        "heading": "Kinachoshughulikiwa hapa",
        "body": "Ombi pekee ambalo kivinjari chako hutuma ili kupakia ukurasa, pamoja na maelezo ya kawaida ya ombi yanayoshughulikiwa na seva ya wavuti. Hakuna akaunti, fomu, upakiaji au jarida."
      },
      {
        "heading": "Uchambuzi na ufuatiliaji",
        "body": "Tovuti hii haiendeshi uchambuzi, telemetry, matangazo wala script za ufuatiliaji za wahusika wengine, na haiweki cookies."
      },
      {
        "heading": "Uhifadhi kwenye kivinjari",
        "body": "Tovuti hii haihifadhi kitu chochote kwenye kivinjari chako."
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
    "intro": "CitraOS est une page de projet indépendante. Elle n'a pas de comptes, pas de formulaires, pas de cookies et aucune analyse.",
    "sections": [
      {
        "heading": "Ce que ce site traite",
        "body": "Uniquement la requête que votre navigateur envoie pour charger la page, y compris les détails standards traités par le serveur web. Il n'y a ni compte, ni formulaire, ni envoi, ni newsletter."
      },
      {
        "heading": "Analyse et suivi",
        "body": "Ce site n'exécute aucun script d'analyse, de télémétrie, de publicité ou de suivi tiers, et ne dépose aucun cookie."
      },
      {
        "heading": "Stockage dans le navigateur",
        "body": "Ce site ne stocke rien dans votre navigateur."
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
    "intro": "CitraOS es una página de proyecto independiente. No tiene cuentas, formularios, cookies ni analítica.",
    "sections": [
      {
        "heading": "Que procesa este sitio",
        "body": "Solo la petición que su navegador hace para cargar la página, incluidos los detalles estándar de la petición que trata el servidor web. No hay cuenta, formulario, envío ni boletín."
      },
      {
        "heading": "Analítica y seguimiento",
        "body": "Este sitio no ejecuta scripts de analítica, telemetría, publicidad ni seguimiento de terceros, y no usa cookies."
      },
      {
        "heading": "Almacenamiento en el navegador",
        "body": "Este sitio no guarda nada en su navegador."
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
    "intro": "CitraOS ist eine unabhängige Projektseite. Sie hat keine Konten, keine Formulare, keine Cookies und keine Analyse.",
    "sections": [
      {
        "heading": "Was diese Seite verarbeitet",
        "body": "Nur die Anfrage Ihres Browsers zum Laden der Seite, einschließlich der üblichen Anfragedaten, die der Webserver verarbeitet. Es gibt kein Konto, kein Formular, keinen Upload und keinen Newsletter."
      },
      {
        "heading": "Analyse und Tracking",
        "body": "Diese Seite führt keine Analyse-, Telemetrie-, Werbe- oder Tracking-Skripte Dritter aus und setzt keine Cookies."
      },
      {
        "heading": "Speicherung im Browser",
        "body": "Diese Seite speichert nichts in Ihrem Browser."
      },
      {
        "heading": "Kontakt",
        "body": "Für dieses Projekt kontaktieren Sie Andrew Aliela unter andrew@andrewaliela.com. Der Quellcode liegt unter https://github.com/andrewaliela/citra."
      },
      {
        "heading": "Personenbezogene Daten auf der Gruenderseite",
        "body": "Wenn Sie den Hinweis fuer andrewaliela.com und seine Formulare suchen, lesen Sie den Hinweis auf dieser Seite."
      }
    ]
  },
  "ja": {
    "title": "プライバシー通知",
    "intro": "CitraOS は独立したプロジェクトページです。アカウント、フォーム、Cookie、分析はありません。",
    "sections": [
      {
        "heading": "このサイトが処理するもの",
        "body": "ページを読み込むためにブラウザが送るリクエストと、Web サーバーが処理する標準的なリクエスト情報のみです。アカウント、フォーム、アップロード、ニュースレターはありません。"
      },
      {
        "heading": "分析とトラッキング",
        "body": "このサイトは、分析、テレメトリ、広告、第三者のトラッキングスクリプトを実行せず、Cookie も設定しません。"
      },
      {
        "heading": "ブラウザ内の保存",
        "body": "このサイトはブラウザに何も保存しません。"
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
    "intro": "O CitraOS é uma página de projeto independente. Não tem contas, formulários, cookies nem análises.",
    "sections": [
      {
        "heading": "O que este site processa",
        "body": "Apenas o pedido que o seu navegador faz para carregar a página, incluindo os dados padrão do pedido tratados pelo servidor web. Não há conta, formulário, envio nem newsletter."
      },
      {
        "heading": "Análise e rastreamento",
        "body": "Este site não executa scripts de análise, telemetria, publicidade ou rastreamento de terceiros, e não define cookies."
      },
      {
        "heading": "Armazenamento no navegador",
        "body": "Este site não guarda nada no seu navegador."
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
