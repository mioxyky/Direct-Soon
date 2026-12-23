"use client";
import {createContext, useContext, useEffect, useState} from "react";

// Event names, subtitle, home, local time, controls, units and test controls.
const strings = {
  fr:["Noël","Nouvel An","Les décomptes des fêtes","Accueil","Heure locale","Plein écran","Thème","Automatique","Clair","Sombre","OLED","jours","heures","minutes","secondes","Tester les feux","Arrêter le test","Événements","Chargement…"],
  en:["Christmas","New Year","Holiday countdowns","Home","Local time","Fullscreen","Theme","Automatic","Light","Dark","OLED","days","hours","minutes","seconds","Test fireworks","Stop test","Events","Loading…"],
  es:["Navidad","Año Nuevo","Cuenta atrás de las fiestas","Inicio","Hora local","Pantalla completa","Tema","Automático","Claro","Oscuro","OLED","días","horas","minutos","segundos","Probar fuegos","Detener prueba","Eventos","Cargando…"],
  de:["Weihnachten","Neujahr","Countdowns für die Feiertage","Startseite","Ortszeit","Vollbild","Design","Automatisch","Hell","Dunkel","OLED","Tage","Stunden","Minuten","Sekunden","Feuerwerk testen","Test stoppen","Ereignisse","Laden…"],
  it:["Natale","Capodanno","Conti alla rovescia delle feste","Home","Ora locale","Schermo intero","Tema","Automatico","Chiaro","Scuro","OLED","giorni","ore","minuti","secondi","Prova fuochi","Ferma prova","Eventi","Caricamento…"],
  pt:["Natal","Ano Novo","Contagens regressivas das festas","Início","Hora local","Tela cheia","Tema","Automático","Claro","Escuro","OLED","dias","horas","minutos","segundos","Testar fogos","Parar teste","Eventos","Carregando…"],
  nl:["Kerstmis","Nieuwjaar","Aftellen naar de feestdagen","Home","Lokale tijd","Volledig scherm","Thema","Automatisch","Licht","Donker","OLED","dagen","uren","minuten","seconden","Vuurwerk testen","Test stoppen","Evenementen","Laden…"],
  pl:["Boże Narodzenie","Nowy Rok","Odliczanie do świąt","Strona główna","Czas lokalny","Pełny ekran","Motyw","Automatyczny","Jasny","Ciemny","OLED","dni","godziny","minuty","sekundy","Test fajerwerków","Zatrzymaj test","Wydarzenia","Ładowanie…"],
  ja:["クリスマス","新年","祝日へのカウントダウン","ホーム","現地時刻","全画面","テーマ","自動","ライト","ダーク","OLED","日","時間","分","秒","花火をテスト","テスト停止","イベント","読み込み中…"],
  ko:["크리스마스","새해","축제 카운트다운","홈","현지 시간","전체 화면","테마","자동","밝게","어둡게","OLED","일","시간","분","초","불꽃놀이 테스트","테스트 중지","이벤트","로딩 중…"],
  zh:["圣诞节","新年","节日倒计时","首页","当地时间","全屏","主题","自动","浅色","深色","OLED","天","小时","分钟","秒","测试烟花","停止测试","活动","加载中…"],
  ru:["Рождество","Новый год","Обратный отсчёт праздников","Главная","Местное время","Полный экран","Тема","Авто","Светлая","Тёмная","OLED","дни","часы","минуты","секунды","Тест фейерверков","Остановить тест","События","Загрузка…"],
  ar:["عيد الميلاد","رأس السنة","العد التنازلي للأعياد","الرئيسية","التوقيت المحلي","ملء الشاشة","المظهر","تلقائي","فاتح","داكن","OLED","أيام","ساعات","دقائق","ثوانٍ","اختبار الألعاب النارية","إيقاف الاختبار","الفعاليات","جار التحميل…"]
};
const keys = ["christmas","new-year","subtitle","home","local","fullscreen","theme","auto","light","dark","oled","days","hours","minutes","seconds","test","stop","events","loading"];
const LanguageContext = createContext({locale:"fr", t:Object.fromEntries(keys.map((k,i)=>[k,strings.fr[i]]))});

export function LanguageProvider({children}) {
  const [locale,setLocale] = useState("fr");
  useEffect(()=>{
    const sync = ()=>{
      const preferred = (navigator.languages?.length ? navigator.languages : [navigator.language])
        .map(l=>l?.toLowerCase().split("-")[0]);
      const next = preferred.find(l=>strings[l]) || "en";
      setLocale(next);
      document.documentElement.lang = next;
    };
    sync();
    window.addEventListener("languagechange",sync);
    return ()=>window.removeEventListener("languagechange",sync);
  },[]);
  const t = Object.fromEntries(keys.map((k,i)=>[k,strings[locale][i]]));
  return <LanguageContext.Provider value={{locale,t}}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { return useContext(LanguageContext); }

export function localizedTarget(point,locale) {
  const date = new Date(Date.UTC(2024,point.month-1,point.day,point.hour??0,point.minute??0));
  return new Intl.DateTimeFormat(locale,{day:"numeric",month:"long",hour:"numeric",minute:"2-digit",hourCycle:"h23",timeZone:"UTC"}).format(date);
}
