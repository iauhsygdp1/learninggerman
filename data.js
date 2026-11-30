// German course data for Duolingo clone
const COURSE = {
  language: "German",
  from: "English",
  flag: "🇩🇪",
};

// Exercise helpers
// Types:
// mc: {type:'mc', prompt, question, choices:[], answer, audio?}
// translate: {type:'translate', prompt, source, answer (string or array), hint?}
// listen: {type:'listen', prompt, audioText, answer}
// speak: {type:'speak', prompt, target}
// match: {type:'match', pairs:[[a,b],...]}
// arrange: {type:'arrange', prompt, words:[], answer:[...]}  (answer is array of correct order)
// fill: {type:'fill', prompt, sentence, answer}

let UNITS = [
  {
    id: "u1",
    title: "Unit 1",
    desc: "Basics 1",
    color: "#58CC02",
    lessons: [
      {
        id: "u1l1",
        title: "Basics",
        exercises: [
          { type:"mc", prompt:"Select the correct image", question:"man", choices:["Mann","Frau","Junge","Mädchen"], answer:"Mann" },
          { type:"mc", prompt:"Select the correct image", question:"woman", choices:["Mann","Frau","Junge","Mädchen"], answer:"Frau" },
          { type:"mc", prompt:"Select the correct image", question:"boy", choices:["Mann","Frau","Junge","Mädchen"], answer:"Junge" },
          { type:"mc", prompt:"Select the correct image", question:"girl", choices:["Mann","Frau","Junge","Mädchen"], answer:"Mädchen" },
          { type:"translate", prompt:"Translate this sentence", source:"I am a man", answer:["Ich bin ein Mann","ich bin ein mann"], hint:"Ich = I, bin = am, ein = a, Mann = man" },
          { type:"translate", prompt:"Translate this sentence", source:"She is a woman", answer:["Sie ist eine Frau","sie ist eine frau"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich bin eine Frau", answer:"ich bin eine frau" },
          { type:"arrange", prompt:"Arrange the words", words:["bin","Ich","Mann","ein"], answer:["Ich","bin","ein","Mann"] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich ___ ein Junge", answer:"bin" },
          { type:"speak", prompt:"Say this out loud", target:"Ich bin ein Mann" },
        ]
      },
      {
        id: "u1l2",
        title: "Greetings",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"Hallo", choices:["Hello","Goodbye","Thanks","Please"], answer:"Hello" },
          { type:"mc", prompt:"What does this mean?", question:"Tschüss", choices:["Hello","Goodbye","Thanks","Please"], answer:"Goodbye" },
          { type:"mc", prompt:"What does this mean?", question:"Danke", choices:["Hello","Goodbye","Thanks","Please"], answer:"Thanks" },
          { type:"mc", prompt:"What does this mean?", question:"Bitte", choices:["Hello","Goodbye","Thanks","Please"], answer:"Please" },
          { type:"translate", prompt:"Translate this sentence", source:"Good morning", answer:["Guten Morgen","guten morgen"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"Good night", answer:["Gute Nacht","gute nacht"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Guten Tag", answer:"guten tag" },
          { type:"arrange", prompt:"Arrange the words", words:["du","Wie","geht","es","?"], answer:["Wie","geht","es","du","?"] },
          { type:"arrange", prompt:"Arrange the words", words:["Mir","gut","geht","es"], answer:["Mir","geht","es","gut"] },
          { type:"speak", prompt:"Say this out loud", target:"Guten Morgen" },
        ]
      },
      {
        id: "u1l3",
        title: "Food",
        exercises: [
          { type:"mc", prompt:"Select the correct image", question:"apple", choices:["Apfel","Brot","Wasser","Käse"], answer:"Apfel" },
          { type:"mc", prompt:"Select the correct image", question:"bread", choices:["Apfel","Brot","Wasser","Käse"], answer:"Brot" },
          { type:"mc", prompt:"Select the correct image", question:"water", choices:["Apfel","Brot","Wasser","Käse"], answer:"Wasser" },
          { type:"mc", prompt:"Select the correct image", question:"cheese", choices:["Apfel","Brot","Wasser","Käse"], answer:"Käse" },
          { type:"translate", prompt:"Translate this sentence", source:"I eat an apple", answer:["Ich esse einen Apfel","ich esse einen apfel"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"She drinks water", answer:["Sie trinkt Wasser","sie trinkt wasser"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich esse Brot", answer:"ich esse brot" },
          { type:"match", prompt:"Match the pairs", pairs:[["Apfel","apple"],["Brot","bread"],["Wasser","water"],["Käse","cheese"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich ___ Brot", answer:"esse" },
          { type:"speak", prompt:"Say this out loud", target:"Ich esse einen Apfel" },
        ]
      },
    ]
  },
  {
    id: "u2",
    title: "Unit 2",
    desc: "Phrases",
    color: "#1CB0F6",
    lessons: [
      {
        id: "u2l1",
        title: "Common Phrases",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"Wie geht es dir?", choices:["How are you?","What is your name?","Where are you?","How old are you?"], answer:"How are you?" },
          { type:"mc", prompt:"What does this mean?", question:"Ich heiße...", choices:["I am...","My name is...","I live...","I like..."], answer:"My name is..." },
          { type:"mc", prompt:"What does this mean?", question:"Woher kommst du?", choices:["Where are you from?","Where do you live?","Where are you going?","Where is it?"], answer:"Where are you from?" },
          { type:"translate", prompt:"Translate this sentence", source:"My name is Anna", answer:["Ich heiße Anna","mein name ist anna"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"I am from Germany", answer:["Ich komme aus Deutschland","ich bin aus deutschland"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Wie heißt du?", answer:"wie heißt du" },
          { type:"arrange", prompt:"Arrange the words", words:["du","Wie","heißt","?"], answer:["Wie","heißt","du","?"] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich ___ aus Berlin", answer:"komme" },
          { type:"speak", prompt:"Say this out loud", target:"Ich heiße Maria" },
          { type:"mc", prompt:"What does this mean?", question:"Entschuldigung", choices:["Excuse me","Thank you","Please","Sorry (formal)"], answer:"Excuse me" },
        ]
      },
      {
        id: "u2l2",
        title: "Family",
        exercises: [
          { type:"mc", prompt:"Select the correct image", question:"mother", choices:["Mutter","Vater","Bruder","Schwester"], answer:"Mutter" },
          { type:"mc", prompt:"Select the correct image", question:"father", choices:["Mutter","Vater","Bruder","Schwester"], answer:"Vater" },
          { type:"mc", prompt:"Select the correct image", question:"brother", choices:["Mutter","Vater","Bruder","Schwester"], answer:"Bruder" },
          { type:"mc", prompt:"Select the correct image", question:"sister", choices:["Mutter","Vater","Bruder","Schwester"], answer:"Schwester" },
          { type:"translate", prompt:"Translate this sentence", source:"My mother is nice", answer:["Meine Mutter ist nett","meine mutter ist nett"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"I have a brother", answer:["Ich habe einen Bruder","ich habe einen bruder"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Mein Vater ist groß", answer:"mein vater ist groß" },
          { type:"match", prompt:"Match the pairs", pairs:[["Mutter","mother"],["Vater","father"],["Bruder","brother"],["Schwester","sister"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich habe eine ___", answer:"Schwester" },
          { type:"speak", prompt:"Say this out loud", target:"Meine Familie ist groß" },
        ]
      },
      {
        id: "u2l3",
        title: "Animals",
        exercises: [
          { type:"mc", prompt:"Select the correct image", question:"dog", choices:["Hund","Katze","Vogel","Fisch"], answer:"Hund" },
          { type:"mc", prompt:"Select the correct image", question:"cat", choices:["Hund","Katze","Vogel","Fisch"], answer:"Katze" },
          { type:"mc", prompt:"Select the correct image", question:"bird", choices:["Hund","Katze","Vogel","Fisch"], answer:"Vogel" },
          { type:"mc", prompt:"Select the correct image", question:"fish", choices:["Hund","Katze","Vogel","Fisch"], answer:"Fisch" },
          { type:"translate", prompt:"Translate this sentence", source:"The dog is big", answer:["Der Hund ist groß","der hund ist groß"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"I have a cat", answer:["Ich habe eine Katze","ich habe eine katze"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Die Katze ist klein", answer:"die katze ist klein" },
          { type:"match", prompt:"Match the pairs", pairs:[["Hund","dog"],["Katze","cat"],["Vogel","bird"],["Fisch","fish"]] },
          { type:"arrange", prompt:"Arrange the words", words:["ist","Der","groß","Hund"], answer:["Der","Hund","ist","groß"] },
          { type:"speak", prompt:"Say this out loud", target:"Der Hund ist klein" },
        ]
      },
    ]
  },
  {
    id: "u3",
    title: "Unit 3",
    desc: "Food & Drink",
    color: "#FF9600",
    lessons: [
      {
        id: "u3l1",
        title: "Drinks",
        exercises: [
          { type:"mc", prompt:"Select the correct image", question:"coffee", choices:["Kaffee","Tee","Milch","Saft"], answer:"Kaffee" },
          { type:"mc", prompt:"Select the correct image", question:"tea", choices:["Kaffee","Tee","Milch","Saft"], answer:"Tee" },
          { type:"mc", prompt:"Select the correct image", question:"milk", choices:["Kaffee","Tee","Milch","Saft"], answer:"Milch" },
          { type:"mc", prompt:"Select the correct image", question:"juice", choices:["Kaffee","Tee","Milch","Saft"], answer:"Saft" },
          { type:"translate", prompt:"Translate this sentence", source:"I drink coffee", answer:["Ich trinke Kaffee","ich trinke kaffee"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"She drinks tea", answer:["Sie trinkt Tee","sie trinkt tee"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich trinke Milch", answer:"ich trinke milch" },
          { type:"match", prompt:"Match the pairs", pairs:[["Kaffee","coffee"],["Tee","tea"],["Milch","milk"],["Saft","juice"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich ___ Tee", answer:"trinke" },
          { type:"speak", prompt:"Say this out loud", target:"Ich trinke Kaffee" },
        ]
      },
      {
        id: "u3l2",
        title: "Numbers",
        exercises: [
          { type:"mc", prompt:"What number?", question:"eins", choices:["1","2","3","4"], answer:"1" },
          { type:"mc", prompt:"What number?", question:"zwei", choices:["1","2","3","4"], answer:"2" },
          { type:"mc", prompt:"What number?", question:"drei", choices:["1","2","3","4"], answer:"3" },
          { type:"mc", prompt:"What number?", question:"vier", choices:["1","2","3","4"], answer:"4" },
          { type:"translate", prompt:"Translate this sentence", source:"I have two apples", answer:["Ich habe zwei Äpfel","ich habe zwei äpfel","ich habe zwei apfel"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"Three cats", answer:["Drei Katzen","drei katzen"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich habe drei Hunde", answer:"ich habe drei hunde" },
          { type:"match", prompt:"Match the pairs", pairs:[["eins","1"],["zwei","2"],["drei","3"],["vier","4"]] },
          { type:"arrange", prompt:"Arrange the words", words:["habe","Ich","Äpfel","zwei"], answer:["Ich","habe","zwei","Äpfel"] },
          { type:"speak", prompt:"Say this out loud", target:"Ich habe zwei Äpfel" },
        ]
      },
      {
        id: "u3l3",
        title: "Colors",
        exercises: [
          { type:"mc", prompt:"What color?", question:"rot", choices:["red","blue","green","yellow"], answer:"red" },
          { type:"mc", prompt:"What color?", question:"blau", choices:["red","blue","green","yellow"], answer:"blue" },
          { type:"mc", prompt:"What color?", question:"grün", choices:["red","blue","green","yellow"], answer:"green" },
          { type:"mc", prompt:"What color?", question:"gelb", choices:["red","blue","green","yellow"], answer:"yellow" },
          { type:"translate", prompt:"Translate this sentence", source:"The apple is red", answer:["Der Apfel ist rot","der apfel ist rot"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"The sky is blue", answer:["Der Himmel ist blau","der himmel ist blau"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Die Banane ist gelb", answer:"die banane ist gelb" },
          { type:"match", prompt:"Match the pairs", pairs:[["rot","red"],["blau","blue"],["grün","green"],["gelb","yellow"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Der Himmel ist ___", answer:"blau" },
          { type:"speak", prompt:"Say this out loud", target:"Der Apfel ist rot" },
        ]
      },
    ]
  },
  {
    id: "u4",
    title: "Unit 4",
    desc: "Travel",
    color: "#CE82FF",
    lessons: [
      {
        id: "u4l1",
        title: "Places",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"airport", choices:["Flughafen","Bahnhof","Hotel","Restaurant"], answer:"Flughafen" },
          { type:"mc", prompt:"Select the correct", question:"train station", choices:["Flughafen","Bahnhof","Hotel","Restaurant"], answer:"Bahnhof" },
          { type:"mc", prompt:"Select the correct", question:"hotel", choices:["Flughafen","Bahnhof","Hotel","Restaurant"], answer:"Hotel" },
          { type:"mc", prompt:"Select the correct", question:"restaurant", choices:["Flughafen","Bahnhof","Hotel","Restaurant"], answer:"Restaurant" },
          { type:"translate", prompt:"Translate this sentence", source:"Where is the hotel?", answer:["Wo ist das Hotel?","wo ist das hotel"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"The train station is here", answer:["Der Bahnhof ist hier","der bahnhof ist hier"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Wo ist der Flughafen?", answer:"wo ist der flughafen" },
          { type:"match", prompt:"Match the pairs", pairs:[["Flughafen","airport"],["Bahnhof","train station"],["Hotel","hotel"],["Restaurant","restaurant"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Wo ist der ___?", answer:"Bahnhof" },
          { type:"speak", prompt:"Say this out loud", target:"Wo ist das Hotel?" },
        ]
      },
      {
        id: "u4l2",
        title: "Directions",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"links", choices:["left","right","straight","back"], answer:"left" },
          { type:"mc", prompt:"What does this mean?", question:"rechts", choices:["left","right","straight","back"], answer:"right" },
          { type:"mc", prompt:"What does this mean?", question:"geradeaus", choices:["left","right","straight","back"], answer:"straight" },
          { type:"translate", prompt:"Translate this sentence", source:"Go left", answer:["Geh nach links","geh nach links","geh links"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"Go straight", answer:["Geh geradeaus","geh geradeaus"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Geh nach rechts", answer:"geh nach rechts" },
          { type:"arrange", prompt:"Arrange the words", words:["nach","Geh","links"], answer:["Geh","nach","links"] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Geh ___", answer:"geradeaus" },
          { type:"speak", prompt:"Say this out loud", target:"Geh nach links" },
          { type:"mc", prompt:"What does this mean?", question:"zurück", choices:["left","right","straight","back"], answer:"back" },
        ]
      },
    ]
  },
  {
    id: "u5",
    title: "Unit 5",
    desc: "Time & Date",
    color: "#FFC800",
    lessons: [
      {
        id: "u5l1",
        title: "Days",
        exercises: [
          { type:"mc", prompt:"What day?", question:"Montag", choices:["Monday","Tuesday","Wednesday","Thursday"], answer:"Monday" },
          { type:"mc", prompt:"What day?", question:"Dienstag", choices:["Monday","Tuesday","Wednesday","Thursday"], answer:"Tuesday" },
          { type:"mc", prompt:"What day?", question:"Mittwoch", choices:["Monday","Tuesday","Wednesday","Thursday"], answer:"Wednesday" },
          { type:"mc", prompt:"What day?", question:"Donnerstag", choices:["Monday","Tuesday","Wednesday","Thursday"], answer:"Thursday" },
          { type:"translate", prompt:"Translate this sentence", source:"Today is Monday", answer:["Heute ist Montag","heute ist montag"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"Tomorrow is Tuesday", answer:["Morgen ist Dienstag","morgen ist dienstag"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Heute ist Mittwoch", answer:"heute ist mittwoch" },
          { type:"match", prompt:"Match the pairs", pairs:[["Montag","Monday"],["Dienstag","Tuesday"],["Mittwoch","Wednesday"],["Donnerstag","Thursday"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Heute ist ___", answer:"Montag" },
          { type:"speak", prompt:"Say this out loud", target:"Heute ist Montag" },
        ]
      },
      {
        id: "u5l2",
        title: "Months",
        exercises: [
          { type:"mc", prompt:"What month?", question:"Januar", choices:["January","February","March","April"], answer:"January" },
          { type:"mc", prompt:"What month?", question:"Februar", choices:["January","February","March","April"], answer:"February" },
          { type:"mc", prompt:"What month?", question:"März", choices:["January","February","March","April"], answer:"March" },
          { type:"mc", prompt:"What month?", question:"April", choices:["January","February","March","April"], answer:"April" },
          { type:"translate", prompt:"Translate this sentence", source:"My birthday is in March", answer:["Mein Geburtstag ist im März","mein geburtstag ist im märz"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Im Januar ist es kalt", answer:"im januar ist es kalt" },
          { type:"match", prompt:"Match the pairs", pairs:[["Januar","January"],["Februar","February"],["März","March"],["April","April"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Im ___ ist es warm", answer:"April" },
          { type:"speak", prompt:"Say this out loud", target:"Im Januar ist es kalt" },
          { type:"translate", prompt:"Translate this sentence", source:"In April", answer:["Im April","im april"], hint:"" },
        ]
      },
    ]
  },
  {
    id: "u6",
    title: "Unit 6",
    desc: "Weather",
    color: "#1CB0F6",
    lessons: [
      {
        id: "u6l1",
        title: "Weather",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"Das Wetter ist schön", choices:["The weather is nice","The weather is bad","It is raining","It is snowing"], answer:"The weather is nice" },
          { type:"mc", prompt:"What does this mean?", question:"Es regnet", choices:["It is sunny","It is raining","It is snowing","It is windy"], answer:"It is raining" },
          { type:"mc", prompt:"What does this mean?", question:"Es schneit", choices:["It is sunny","It is raining","It is snowing","It is windy"], answer:"It is snowing" },
          { type:"mc", prompt:"What does this mean?", question:"Die Sonne scheint", choices:["The sun is shining","The wind is blowing","It is cloudy","It is cold"], answer:"The sun is shining" },
          { type:"translate", prompt:"Translate this sentence", source:"It is cold", answer:["Es ist kalt","es ist kalt"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"It is hot", answer:["Es ist heiß","es ist heiss","es ist heiß"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Es regnet heute", answer:"es regnet heute" },
          { type:"arrange", prompt:"Arrange the words", words:["ist","Das","schön","Wetter"], answer:["Das","Wetter","ist","schön"] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Es ___ heute", answer:"regnet" },
          { type:"speak", prompt:"Say this out loud", target:"Das Wetter ist schön" },
        ]
      },
    ]
  },
  {
    id: "u7",
    title: "Unit 7",
    desc: "Professions",
    color: "#FF4B4B",
    lessons: [
      {
        id: "u7l1",
        title: "Jobs",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"teacher", choices:["Lehrer","Arzt","Koch","Polizist"], answer:"Lehrer" },
          { type:"mc", prompt:"Select the correct", question:"doctor", choices:["Lehrer","Arzt","Koch","Polizist"], answer:"Arzt" },
          { type:"mc", prompt:"Select the correct", question:"cook", choices:["Lehrer","Arzt","Koch","Polizist"], answer:"Koch" },
          { type:"mc", prompt:"Select the correct", question:"police officer", choices:["Lehrer","Arzt","Koch","Polizist"], answer:"Polizist" },
          { type:"translate", prompt:"Translate this sentence", source:"I am a teacher", answer:["Ich bin Lehrer","ich bin lehrer","Ich bin ein Lehrer"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"She is a doctor", answer:["Sie ist Ärztin","sie ist ärztin","Sie ist Arzt"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Mein Vater ist Koch", answer:"mein vater ist koch" },
          { type:"match", prompt:"Match the pairs", pairs:[["Lehrer","teacher"],["Arzt","doctor"],["Koch","cook"],["Polizist","police officer"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich bin ___", answer:"Lehrer" },
          { type:"speak", prompt:"Say this out loud", target:"Ich bin Lehrer" },
        ]
      },
    ]
  },
  {
    id: "u8",
    title: "Unit 8",
    desc: "Shopping",
    color: "#CE82FF",
    lessons: [
      {
        id: "u8l1",
        title: "At the store",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"Wie viel kostet das?", choices:["How much does it cost?","Where is it?","What is this?","Can I help you?"], answer:"How much does it cost?" },
          { type:"mc", prompt:"What does this mean?", question:"Ich möchte bezahlen", choices:["I want to pay","I want to buy","I need help","I am looking"], answer:"I want to pay" },
          { type:"translate", prompt:"Translate this sentence", source:"How much is this?", answer:["Wie viel kostet das?","wie viel kostet das"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"I would like to buy this", answer:["Ich möchte das kaufen","ich möchte das kaufen"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Das kostet fünf Euro", answer:"das kostet fünf euro" },
          { type:"arrange", prompt:"Arrange the words", words:["kostet","das","Wie viel","?"], answer:["Wie viel","kostet","das","?"] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich möchte ___", answer:"bezahlen" },
          { type:"speak", prompt:"Say this out loud", target:"Wie viel kostet das?" },
          { type:"mc", prompt:"What does this mean?", question:"Kassenbon", choices:["Receipt","Money","Bag","Card"], answer:"Receipt" },
          { type:"match", prompt:"Match the pairs", pairs:[["Euro","euro"],["Kasse","cash register"],["Kassenbon","receipt"],["Tüte","bag"]] },
        ]
      },
    ]
  },
  {
    id: "u9",
    title: "Unit 9",
    desc: "House",
    color: "#FF9600",
    lessons: [
      {
        id: "u9l1",
        title: "Rooms",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"kitchen", choices:["Küche","Schlafzimmer","Wohnzimmer","Bad"], answer:"Küche" },
          { type:"mc", prompt:"Select the correct", question:"bedroom", choices:["Küche","Schlafzimmer","Wohnzimmer","Bad"], answer:"Schlafzimmer" },
          { type:"mc", prompt:"Select the correct", question:"living room", choices:["Küche","Schlafzimmer","Wohnzimmer","Bad"], answer:"Wohnzimmer" },
          { type:"mc", prompt:"Select the correct", question:"bathroom", choices:["Küche","Schlafzimmer","Wohnzimmer","Bad"], answer:"Bad" },
          { type:"translate", prompt:"Translate this sentence", source:"The kitchen is big", answer:["Die Küche ist groß","die küche ist groß"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"I am in the living room", answer:["Ich bin im Wohnzimmer","ich bin im wohnzimmer"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Das Schlafzimmer ist klein", answer:"das schlafzimmer ist klein" },
          { type:"match", prompt:"Match the pairs", pairs:[["Küche","kitchen"],["Schlafzimmer","bedroom"],["Wohnzimmer","living room"],["Bad","bathroom"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich bin im ___", answer:"Wohnzimmer" },
          { type:"speak", prompt:"Say this out loud", target:"Die Küche ist groß" },
        ]
      },
    ]
  },
  {
    id: "u10",
    title: "Unit 10",
    desc: "Clothing",
    color: "#58CC02",
    lessons: [
      {
        id: "u10l1",
        title: "Clothes",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"shirt", choices:["Hemd","Hose","Schuhe","Jacke"], answer:"Hemd" },
          { type:"mc", prompt:"Select the correct", question:"pants", choices:["Hemd","Hose","Schuhe","Jacke"], answer:"Hose" },
          { type:"mc", prompt:"Select the correct", question:"shoes", choices:["Hemd","Hose","Schuhe","Jacke"], answer:"Schuhe" },
          { type:"mc", prompt:"Select the correct", question:"jacket", choices:["Hemd","Hose","Schuhe","Jacke"], answer:"Jacke" },
          { type:"translate", prompt:"Translate this sentence", source:"I wear a jacket", answer:["Ich trage eine Jacke","ich trage eine jacke"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"The shoes are new", answer:["Die Schuhe sind neu","die schuhe sind neu"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Das Hemd ist blau", answer:"das hemd ist blau" },
          { type:"match", prompt:"Match the pairs", pairs:[["Hemd","shirt"],["Hose","pants"],["Schuhe","shoes"],["Jacke","jacket"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich trage ___", answer:"Hemd" },
          { type:"speak", prompt:"Say this out loud", target:"Ich trage eine Jacke" },
        ]
      },
    ]
  },
  {
    id: "u11",
    title: "Unit 11",
    desc: "Transport",
    color: "#1CB0F6",
    lessons: [
      {
        id: "u11l1",
        title: "Vehicles",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"car", choices:["Auto","Bus","Zug","Fahrrad"], answer:"Auto" },
          { type:"mc", prompt:"Select the correct", question:"bus", choices:["Auto","Bus","Zug","Fahrrad"], answer:"Bus" },
          { type:"mc", prompt:"Select the correct", question:"train", choices:["Auto","Bus","Zug","Fahrrad"], answer:"Zug" },
          { type:"mc", prompt:"Select the correct", question:"bicycle", choices:["Auto","Bus","Zug","Fahrrad"], answer:"Fahrrad" },
          { type:"translate", prompt:"Translate this sentence", source:"I go by train", answer:["Ich fahre mit dem Zug","ich fahre mit dem zug"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"The car is fast", answer:["Das Auto ist schnell","das auto ist schnell"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich fahre mit dem Bus", answer:"ich fahre mit dem bus" },
          { type:"match", prompt:"Match the pairs", pairs:[["Auto","car"],["Bus","bus"],["Zug","train"],["Fahrrad","bicycle"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich fahre mit dem ___", answer:"Zug" },
          { type:"speak", prompt:"Say this out loud", target:"Ich fahre mit dem Zug" },
        ]
      },
    ]
  },
  {
    id: "u12",
    title: "Unit 12",
    desc: "Body",
    color: "#FF4B4B",
    lessons: [
      {
        id: "u12l1",
        title: "Body parts",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"head", choices:["Kopf","Hand","Fuß","Auge"], answer:"Kopf" },
          { type:"mc", prompt:"Select the correct", question:"hand", choices:["Kopf","Hand","Fuß","Auge"], answer:"Hand" },
          { type:"mc", prompt:"Select the correct", question:"foot", choices:["Kopf","Hand","Fuß","Auge"], answer:"Fuß" },
          { type:"mc", prompt:"Select the correct", question:"eye", choices:["Kopf","Hand","Fuß","Auge"], answer:"Auge" },
          { type:"translate", prompt:"Translate this sentence", source:"My head hurts", answer:["Mein Kopf tut weh","mein kopf tut weh"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"I have two hands", answer:["Ich habe zwei Hände","ich habe zwei hände"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Meine Augen sind blau", answer:"meine augen sind blau" },
          { type:"match", prompt:"Match the pairs", pairs:[["Kopf","head"],["Hand","hand"],["Fuß","foot"],["Auge","eye"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Mein ___ tut weh", answer:"Kopf" },
          { type:"speak", prompt:"Say this out loud", target:"Mein Kopf tut weh" },
        ]
      },
    ]
  },
  {
    id: "u13",
    title: "Unit 13",
    desc: "School",
    color: "#CE82FF",
    lessons: [
      {
        id: "u13l1",
        title: "Education",
        exercises: [
          { type:"mc", prompt:"Select the correct", question:"school", choices:["Schule","Buch","Lehrer","Student"], answer:"Schule" },
          { type:"mc", prompt:"Select the correct", question:"book", choices:["Schule","Buch","Lehrer","Student"], answer:"Buch" },
          { type:"mc", prompt:"Select the correct", question:"teacher", choices:["Schule","Buch","Lehrer","Student"], answer:"Lehrer" },
          { type:"mc", prompt:"Select the correct", question:"student", choices:["Schule","Buch","Lehrer","Student"], answer:"Student" },
          { type:"translate", prompt:"Translate this sentence", source:"I read a book", answer:["Ich lese ein Buch","ich lese ein buch"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"The school is big", answer:["Die Schule ist groß","die schule ist groß"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich lerne Deutsch", answer:"ich lerne deutsch" },
          { type:"match", prompt:"Match the pairs", pairs:[["Schule","school"],["Buch","book"],["Lehrer","teacher"],["Student","student"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich ___ Deutsch", answer:"lerne" },
          { type:"speak", prompt:"Say this out loud", target:"Ich lerne Deutsch" },
        ]
      },
    ]
  },
  {
    id: "u14",
    title: "Unit 14",
    desc: "Emotions",
    color: "#FFC800",
    lessons: [
      {
        id: "u14l1",
        title: "Feelings",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"Ich bin glücklich", choices:["I am happy","I am sad","I am tired","I am angry"], answer:"I am happy" },
          { type:"mc", prompt:"What does this mean?", question:"Ich bin traurig", choices:["I am happy","I am sad","I am tired","I am angry"], answer:"I am sad" },
          { type:"mc", prompt:"What does this mean?", question:"Ich bin müde", choices:["I am happy","I am sad","I am tired","I am angry"], answer:"I am tired" },
          { type:"mc", prompt:"What does this mean?", question:"Ich bin wütend", choices:["I am happy","I am sad","I am tired","I am angry"], answer:"I am angry" },
          { type:"translate", prompt:"Translate this sentence", source:"I am happy", answer:["Ich bin glücklich","ich bin glücklich"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"She is tired", answer:["Sie ist müde","sie ist müde"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich bin traurig", answer:"ich bin traurig" },
          { type:"match", prompt:"Match the pairs", pairs:[["glücklich","happy"],["traurig","sad"],["müde","tired"],["wütend","angry"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich bin ___", answer:"glücklich" },
          { type:"speak", prompt:"Say this out loud", target:"Ich bin glücklich" },
        ]
      },
    ]
  },
  {
    id: "u15",
    title: "Unit 15",
    desc: "Time expressions",
    color: "#FF9600",
    lessons: [
      {
        id: "u15l1",
        title: "When",
        exercises: [
          { type:"mc", prompt:"What does this mean?", question:"jetzt", choices:["now","later","before","after"], answer:"now" },
          { type:"mc", prompt:"What does this mean?", question:"später", choices:["now","later","before","after"], answer:"later" },
          { type:"mc", prompt:"What does this mean?", question:"vorher", choices:["now","later","before","after"], answer:"before" },
          { type:"mc", prompt:"What does this mean?", question:"nachher", choices:["now","later","before","after"], answer:"after" },
          { type:"translate", prompt:"Translate this sentence", source:"I am coming now", answer:["Ich komme jetzt","ich komme jetzt"], hint:"" },
          { type:"translate", prompt:"Translate this sentence", source:"See you later", answer:["Bis später","bis später"], hint:"" },
          { type:"listen", prompt:"Type what you hear", audioText:"Ich komme später", answer:"ich komme später" },
          { type:"match", prompt:"Match the pairs", pairs:[["jetzt","now"],["später","later"],["vorher","before"],["nachher","after"]] },
          { type:"fill", prompt:"Complete the sentence", sentence:"Ich komme ___", answer:"jetzt" },
          { type:"speak", prompt:"Say this out loud", target:"Ich komme jetzt" },
        ]
      },
    ]
  },
];

// ---------- Generated 400+ levels ----------
(function generateLevels(){
  const topics = [
    {name:"Greetings", words:[["Hallo","Hello"],["Guten Tag","Good day"],["Tschüss","Bye"],["Danke","Thanks"],["Bitte","Please"],["Guten Morgen","Good morning"],["Gute Nacht","Good night"],["Entschuldigung","Excuse me"]]},
    {name:"Family", words:[["Mutter","Mother"],["Vater","Father"],["Bruder","Brother"],["Schwester","Sister"],["Sohn","Son"],["Tochter","Daughter"],["Eltern","Parents"],["Kind","Child"]]},
    {name:"Food", words:[["Apfel","Apple"],["Brot","Bread"],["Käse","Cheese"],["Wasser","Water"],["Kaffee","Coffee"],["Tee","Tea"],["Milch","Milk"],["Saft","Juice"]]},
    {name:"Animals", words:[["Hund","Dog"],["Katze","Cat"],["Vogel","Bird"],["Fisch","Fish"],["Pferd","Horse"],["Kuh","Cow"],["Schwein","Pig"],["Schaf","Sheep"]]},
    {name:"Colors", words:[["rot","red"],["blau","blue"],["grün","green"],["gelb","yellow"],["schwarz","black"],["weiß","white"],["grau","gray"],["braun","brown"]]},
    {name:"Numbers", words:[["eins","one"],["zwei","two"],["drei","three"],["vier","four"],["fünf","five"],["sechs","six"],["sieben","seven"],["acht","eight"]]},
    {name:"Places", words:[["Flughafen","Airport"],["Bahnhof","Train station"],["Hotel","Hotel"],["Restaurant","Restaurant"],["Schule","School"],["Krankenhaus","Hospital"],["Bank","Bank"],["Post","Post office"]]},
    {name:"Professions", words:[["Lehrer","Teacher"],["Arzt","Doctor"],["Koch","Cook"],["Polizist","Police officer"],["Ingenieur","Engineer"],["Verkäufer","Salesperson"],["Kellner","Waiter"],["Fahrer","Driver"]]},
    {name:"Clothing", words:[["Hemd","Shirt"],["Hose","Pants"],["Schuhe","Shoes"],["Jacke","Jacket"],["Mantel","Coat"],["Kleid","Dress"],["Rock","Skirt"],["Pullover","Sweater"]]},
    {name:"Body", words:[["Kopf","Head"],["Hand","Hand"],["Fuß","Foot"],["Auge","Eye"],["Ohr","Ear"],["Mund","Mouth"],["Nase","Nose"],["Arm","Arm"]]},
    {name:"Transport", words:[["Auto","Car"],["Bus","Bus"],["Zug","Train"],["Fahrrad","Bicycle"],["Flugzeug","Airplane"],["Schiff","Ship"],["Motorrad","Motorcycle"],["Taxi","Taxi"]]},
    {name:"Weather", words:[["Sonne","Sun"],["Regen","Rain"],["Schnee","Snow"],["Wind","Wind"],["Wolke","Cloud"],["Sturm","Storm"],["Gewitter","Thunderstorm"],["Nebel","Fog"]]},
    {name:"House", words:[["Küche","Kitchen"],["Schlafzimmer","Bedroom"],["Wohnzimmer","Living room"],["Bad","Bathroom"],["Tür","Door"],["Fenster","Window"],["Tisch","Table"],["Stuhl","Chair"]]},
    {name:"Emotions", words:[["glücklich","happy"],["traurig","sad"],["müde","tired"],["wütend","angry"],["nervös","nervous"],["aufgeregt","excited"],["ruhig","calm"],["stolz","proud"]]},
    {name:"Time", words:[["jetzt","now"],["später","later"],["vorher","before"],["nachher","after"],["immer","always"],["nie","never"],["oft","often"],["manchmal","sometimes"]]},
    {name:"School", words:[["Buch","Book"],["Heft","Notebook"],["Stift","Pen"],["Lehrer","Teacher"],["Student","Student"],["Klasse","Class"],["Prüfung","Exam"],["Hausaufgabe","Homework"]]},
    {name:"Shopping", words:[["Euro","Euro"],["Kasse","Cash register"],["Kassenbon","Receipt"],["Tüte","Bag"],["Preis","Price"],["Rabatt","Discount"],["Angebot","Offer"],["Geld","Money"]]},
    {name:"Directions", words:[["links","left"],["rechts","right"],["geradeaus","straight"],["zurück","back"],["oben","up"],["unten","down"],["hier","here"],["dort","there"]]},
    {name:"Months", words:[["Januar","January"],["Februar","February"],["März","March"],["April","April"],["Mai","May"],["Juni","June"],["Juli","July"],["August","August"]]},
    {name:"Days", words:[["Montag","Monday"],["Dienstag","Tuesday"],["Mittwoch","Wednesday"],["Donnerstag","Thursday"],["Freitag","Friday"],["Samstag","Saturday"],["Sonntag","Sunday"],["Woche","Week"]]},
  ];
  const colors = ["#58CC02","#1CB0F6","#FF9600","#CE82FF","#FFC800","#FF4B4B","#89E219","#1899D6"];
  const totalLevels = 400;
  const lessonsPerUnit = 5;
  const totalUnits = Math.ceil(totalLevels / lessonsPerUnit);
  let levelCounter = 16; // continue after u15
  for(let u=0; u<totalUnits; u++){
    const unitNum = 16 + u;
    const topic = topics[u % topics.length];
    const lessons = [];
    for(let l=0; l<lessonsPerUnit; l++){
      if(levelCounter > totalLevels + 15) break;
      const lessonId = `gen_u${unitNum}_l${l+1}`;
      const words = topic.words;
      const w0 = words[l % words.length];
      const w1 = words[(l+1) % words.length];
      const w2 = words[(l+2) % words.length];
      const w3 = words[(l+3) % words.length];
      const ex = [];
      // mc word
      ex.push({type:"mc", prompt:"Select the correct", question:w0[1].toLowerCase(), choices:[w0[0],w1[0],w2[0],w3[0]], answer:w0[0]});
      // translate
      ex.push({type:"translate", prompt:"Translate this sentence", source:`I have a ${w0[1].toLowerCase()}`, answer:[`Ich habe ein ${w0[0]}`.toLowerCase(), `ich habe einen ${w0[0]}`.toLowerCase()], hint:""});
      // listen
      ex.push({type:"listen", prompt:"Type what you hear", audioText:`Das ist ${w0[0]}`, answer:`das ist ${w0[0]}`.toLowerCase()});
      // match
      ex.push({type:"match", prompt:"Match the pairs", pairs:[[w0[0],w0[1]],[w1[0],w1[1]],[w2[0],w2[1]],[w3[0],w3[1]]]});
      // fill
      ex.push({type:"fill", prompt:"Complete the sentence", sentence:`Das ist ein ___`, answer:w0[0]});
      // arrange
      ex.push({type:"arrange", prompt:"Arrange the words", words:["ist","Das",w0[0]], answer:["Das",w0[0],"ist"].concat([]).slice(0,3)});
      // speak
      ex.push({type:"speak", prompt:"Say this out loud", target:`Das ist ${w0[0]}`});
      // mc meaning
      ex.push({type:"mc", prompt:"What does this mean?", question:w1[0], choices:[w1[1],w2[1],w3[1],w0[1]], answer:w1[1]});
      // translate 2
      ex.push({type:"translate", prompt:"Translate this sentence", source:`The ${w1[1].toLowerCase()} is big`, answer:[`Der ${w1[0]} ist groß`.toLowerCase(), `Die ${w1[0]} ist groß`.toLowerCase()], hint:""});
      // fill 2
      ex.push({type:"fill", prompt:"Complete the sentence", sentence:`Ich habe ${w2[1].toLowerCase()}?`, answer:w2[0]});
      lessons.push({id:lessonId, title:`${topic.name} ${l+1}`, exercises:ex});
      levelCounter++;
    }
    UNITS.push({
      id:`gen_u${unitNum}`,
      title:`Unit ${unitNum}`,
      desc: topic.name,
      color: colors[unitNum % colors.length],
      lessons: lessons
    });
  }
})();

// Leaderboard mock data
const LEADERBOARD = [
  {name:"Emma",xp:1240,avatar:"E"},
  {name:"Lukas",xp:1180,avatar:"L"},
  {name:"Sofia",xp:1120,avatar:"S"},
  {name:"Noah",xp:1090,avatar:"N"},
  {name:"Mia",xp:1050,avatar:"M"},
  {name:"Leon",xp:980,avatar:"L"},
  {name:"Hannah",xp:920,avatar:"H"},
  {name:"Finn",xp:870,avatar:"F"},
  {name:"Lara",xp:820,avatar:"L"},
  {name:"Paul",xp:790,avatar:"P"},
  {name:"Anna",xp:760,avatar:"A"},
  {name:"Max",xp:730,avatar:"M"},
  {name:"Lena",xp:700,avatar:"L"},
  {name:"Tim",xp:670,avatar:"T"},
  {name:"Sarah",xp:640,avatar:"S"},
];

// Quests
const QUESTS = [
  {icon:"🔥",title:"Earn 50 XP",desc:"Complete lessons to earn XP",progress:0,total:50,reward:5},
  {icon:"📚",title:"Complete 2 lessons",desc:"Finish 2 lessons today",progress:0,total:2,reward:10},
  {icon:"🎯",title:"Get 10 in a row",desc:"Answer 10 questions correctly in a row",progress:0,total:10,reward:15},
  {icon:"🗣️",title:"Speak 5 times",desc:"Complete 5 speaking exercises",progress:0,total:5,reward:20},
];

// Shop items
const SHOP = [
  {icon:"heart",name:"Heart Refill",desc:"Refill all hearts",price:2000,type:"hearts"},
  {icon:"freeze",name:"Streak Freeze",desc:"Protect your streak for one day",price:1500,type:"freeze"},
  {icon:"xp",name:"XP Boost",desc:"+50% XP for 1 hour",price:3000,type:"xpboost"},
  {icon:"gem",name:"Gem Pack",desc:"+500 gems",price:0,type:"gems"},
  {icon:"owl",name:"Duo Outfit",desc:"Legendary outfit for Duo",price:5000,type:"cosmetic"},
  {icon:"skip",name:"Level Skip",desc:"Skip one hard lesson",price:4000,type:"skip"},
  {icon:"voice",name:"Voice Pack",desc:"New TTS voices",price:2500,type:"voice"},
  {icon:"gold",name:"Golden Owl",desc:"Premium mascot",price:10000,type:"cosmetic"},
];

// Dictionary
const DICTIONARY = [
  ["Hallo","Hello"],["Danke","Thanks"],["Bitte","Please"],["Guten Morgen","Good morning"],["Gute Nacht","Good night"],
  ["Mutter","Mother"],["Vater","Father"],["Bruder","Brother"],["Schwester","Sister"],["Sohn","Son"],["Tochter","Daughter"],
  ["Apfel","Apple"],["Brot","Bread"],["Käse","Cheese"],["Wasser","Water"],["Kaffee","Coffee"],["Tee","Tea"],["Milch","Milk"],
  ["Hund","Dog"],["Katze","Cat"],["Vogel","Bird"],["Fisch","Fish"],["Pferd","Horse"],
  ["rot","red"],["blau","blue"],["grün","green"],["gelb","yellow"],["schwarz","black"],["weiß","white"],
  ["eins","one"],["zwei","two"],["drei","three"],["vier","four"],["fünf","five"],
  ["Auto","Car"],["Bus","Bus"],["Zug","Train"],["Fahrrad","Bicycle"],
  ["Kopf","Head"],["Hand","Hand"],["Fuß","Foot"],["Auge","Eye"],
  ["Haus","House"],["Tür","Door"],["Fenster","Window"],["Tisch","Table"],["Stuhl","Chair"],
  ["glücklich","happy"],["traurig","sad"],["müde","tired"],["wütend","angry"],
  ["jetzt","now"],["später","later"],["vorher","before"],["nachher","after"],
  ["Buch","Book"],["Schule","School"],["Lehrer","Teacher"],["Student","Student"],
];
// Grammar guide
const GRAMMAR = [
  {title:"Noun genders", body:"German nouns have three genders: der (masculine), die (feminine), das (neuter). Plural is always die. Learn the article with each noun."},
  {title:"Verb conjugation", body:"Verbs change by person: ich gehe, du gehst, er/sie/es geht, wir gehen, ihr geht, sie gehen. Regular verbs: stem + ending."},
  {title:"Word order", body:"In statements, the verb is in second position. In questions, verb comes first. In subordinate clauses, verb goes to the end."},
  {title:"Cases", body:"German has four cases: nominative (subject), accusative (direct object), dative (indirect object), genitive (possession). Articles change by case."},
  {title:"Umlauts", body:"ä, ö, ü change the sound. They can also be written ae, oe, ue. ß is a sharp s."},
  {title:"Plurals", body:"Plural forms vary: -e, -en, -er, -s, or unchanged. Always learn the plural with the noun."},
];
// Stories
const STORIES = [
  {
    title: "At the cafe",
    lines: [
      {de:"Guten Tag! Was möchten Sie trinken?", en:"Good day! What would you like to drink?"},
      {de:"Ich möchte einen Kaffee, bitte.", en:"I would like a coffee, please."},
      {de:"Mit Milch oder ohne?", en:"With milk or without?"},
      {de:"Mit Milch, bitte. Und ein Stück Kuchen.", en:"With milk, please. And a piece of cake."},
      {de:"Das macht 5 Euro.", en:"That's 5 euros."},
      {de:"Danke schön!", en:"Thank you very much!"},
    ],
    question: "What did the person order?",
    choices: ["Tea and bread","Coffee and cake","Water and cheese","Juice and apple"],
    answer: "Coffee and cake",
  },
  {
    title: "Meeting a friend",
    lines: [
      {de:"Hallo! Wie geht es dir?", en:"Hello! How are you?"},
      {de:"Mir geht es gut, danke. Und dir?", en:"I'm good, thanks. And you?"},
      {de:"Auch gut. Was machst du heute?", en:"Also good. What are you doing today?"},
      {de:"Ich gehe ins Kino.", en:"I'm going to the cinema."},
      {de:"Viel Spaß!", en:"Have fun!"},
    ],
    question: "Where is the person going?",
    choices: ["To the store","To the cinema","To the park","To school"],
    answer: "To the cinema",
  },
  {
    title: "At the doctor",
    lines: [
      {de:"Guten Tag, Herr Doktor.", en:"Good day, doctor."},
      {de:"Was fehlt Ihnen?", en:"What's wrong?"},
      {de:"Ich habe Kopfschmerzen.", en:"I have a headache."},
      {de:"Seit wann?", en:"Since when?"},
      {de:"Seit gestern.", en:"Since yesterday."},
      {de:"Ich verschreibe Ihnen Tabletten.", en:"I'll prescribe you pills."},
    ],
    question: "What is wrong with the person?",
    choices: ["Stomach ache","Headache","Fever","Cold"],
    answer: "Headache",
  },
  {
    title: "At the supermarket",
    lines: [
      {de:"Guten Tag! Kann ich Ihnen helfen?", en:"Good day! Can I help you?"},
      {de:"Ja, wo finde ich Milch?", en:"Yes, where do I find milk?"},
      {de:"Im Kühlregal, dort hinten.", en:"In the fridge section, back there."},
      {de:"Danke! Und wie viel kostet der Käse?", en:"Thanks! And how much is the cheese?"},
      {de:"Drei Euro fünfzig.", en:"Three euros fifty."},
      {de:"Gut, ich nehme beides.", en:"Good, I'll take both."},
    ],
    question: "Where is the milk?",
    choices: ["In the fridge section","At the checkout","On the shelf","In the bakery"],
    answer: "In the fridge section",
  },
];
// Placement test questions (increasing difficulty)
const PLACEMENT_QUESTIONS = [
  {q:"What does 'Hallo' mean?", choices:["Hello","Goodbye","Thanks","Please"], answer:"Hello", level:1},
  {q:"Translate: I am a man", choices:["Ich bin ein Mann","Du bist ein Mann","Er ist ein Mann","Sie ist ein Mann"], answer:"Ich bin ein Mann", level:1},
  {q:"What is 'Apfel'?", choices:["Apple","Bread","Water","Cheese"], answer:"Apple", level:1},
  {q:"What does 'Danke' mean?", choices:["Thanks","Please","Sorry","Hello"], answer:"Thanks", level:1},
  {q:"Translate: She drinks water", choices:["Sie trinkt Wasser","Er trinkt Wasser","Ich trinke Wasser","Wir trinken Wasser"], answer:"Sie trinkt Wasser", level:2},
  {q:"What is 'Schwester'?", choices:["Sister","Brother","Mother","Father"], answer:"Sister", level:2},
  {q:"Translate: Good morning", choices:["Guten Morgen","Gute Nacht","Guten Tag","Guten Abend"], answer:"Guten Morgen", level:2},
  {q:"What does 'Wo ist das Hotel?' mean?", choices:["Where is the hotel?","What is the hotel?","When is the hotel?","Who is the hotel?"], answer:"Where is the hotel?", level:3},
  {q:"Translate: I am from Germany", choices:["Ich komme aus Deutschland","Ich gehe nach Deutschland","Ich bin in Deutschland","Ich wohne in Deutschland"], answer:"Ich komme aus Deutschland", level:3},
  {q:"What is 'Küche'?", choices:["Kitchen","Bedroom","Bathroom","Living room"], answer:"Kitchen", level:3},
  {q:"Translate: How much does it cost?", choices:["Wie viel kostet das?","Was ist das?","Wo ist das?","Wann ist das?"], answer:"Wie viel kostet das?", level:4},
  {q:"What does 'Ich möchte bezahlen' mean?", choices:["I want to pay","I want to buy","I need help","I am looking"], answer:"I want to pay", level:4},
  {q:"Translate: I wear a jacket", choices:["Ich trage eine Jacke","Ich habe eine Jacke","Ich kaufe eine Jacke","Ich sehe eine Jacke"], answer:"Ich trage eine Jacke", level:4},
  {q:"What is 'Kassenbon'?", choices:["Receipt","Money","Bag","Card"], answer:"Receipt", level:5},
  {q:"Translate: The kitchen is big", choices:["Die Küche ist groß","Die Küche ist klein","Die Küche ist neu","Die Küche ist alt"], answer:"Die Küche ist groß", level:5},
];
// Achievements
const ACHIEVEMENTS = [
  {icon:"🔥",name:"3 Day Streak",unlocked:true},
  {icon:"⭐",name:"100 XP",unlocked:true},
  {icon:"🦉",name:"First Lesson",unlocked:true},
  {icon:"🗣️",name:"Speaker",unlocked:false},
  {icon:"🏆",name:"Top 10",unlocked:false},
  {icon:"📚",name:"5 Lessons",unlocked:false},
  {icon:"🎯",name:"Perfect Score",unlocked:false},
  {icon:"💎",name:"Gem Collector",unlocked:false},
  {icon:"🗣️",name:"Speaker",unlocked:false},
  {icon:"🌍",name:"Polyglot",unlocked:false},
  {icon:"⚡",name:"Speed Learner",unlocked:false},
  {icon:"🎯",name:"Sharpshooter",unlocked:false},
];
