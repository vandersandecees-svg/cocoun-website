// Zoekmachinegegevens per pagina: titel (tabblad + Google), beschrijving (tekst onder de titel in Google)
// en trefwoorden (meta keywords; Google gebruikt die niet, Bing nauwelijks).
// nl = Nederlandse pagina, en/fr = de Engelse en Franse versie (/en/..., /fr/...).
// Houd titels onder ±60 tekens en beschrijvingen onder ±155 tekens, anders kapt Google ze af.
// "psycholoog"/"psychologist" mag als zoekterm (keywords, "op zoek naar een psycholoog?"), maar noem Anne-Lize
// zelf geen psycholoog zolang niet vaststaat dat ze die (beschermde) titel mag voeren.
type Meta = { t: string; d: string; k: string };
type Entry = { nl: Meta; en: Meta; fr: Meta };

export const seo: Record<string, Entry> = {
  '/': {
    nl: {
      t: 'Psychotherapeut in Tongeren en Geel, ook online | Cocoun',
      d: 'Op zoek naar een psycholoog of psychotherapeut in Tongeren? Therapie voor kinderen, jongeren, volwassenen en koppels in Tongeren, Geel of online.',
      k: 'psycholoog Tongeren, psycholoog Limburg, psycholoog Maastricht, Belgische psycholoog, psychotherapeut Tongeren, psychotherapie Tongeren, therapeut Tongeren, psychotherapeut Limburg, psychotherapie Geel, online therapie, EMDR Tongeren, relatietherapie Tongeren, therapie Maastricht',
    },
    en: {
      t: 'English-speaking therapist in Tongeren, Geel, online | Cocoun',
      d: 'Looking for an English-speaking psychologist or therapist? Therapy for children, teens, adults and couples in Tongeren, Geel or online, near Maastricht.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, psychologist near Maastricht, psychologist Brussels online, English speaking therapist Belgium, therapist Tongeren, psychotherapist Limburg, online therapy in English, therapist near Maastricht, EMDR Belgium, couples therapy, expat therapist',
    },
    fr: {
      t: 'Psychothérapeute à Tongres, Geel et en ligne | Cocoun',
      d: 'Psychothérapie et coaching en français, néerlandais et anglais pour enfants, ados, adultes et couples. À Tongres, près de Liège et Visé, à Geel ou en ligne.',
      k: 'psychothérapeute Tongres, psychothérapie Tongres, thérapeute Liège, psychothérapeute Visé, thérapie de couple, EMDR Liège, thérapie en ligne, psychothérapeute francophone Limbourg',
    },
  },
  '/over-mij/': {
    nl: {
      t: 'Over Anne-Lize Stassen, psychotherapeut in Tongeren | Cocoun',
      d: 'Maak kennis met Anne-Lize Stassen: psychotherapeut met ervaring met kinderen, jongeren, volwassenen, koppels en gezinnen. Opgeleid in CGT, EMDR en ABFT.',
      k: 'psycholoog Tongeren, Anne-Lize Stassen, psychotherapeut Tongeren, therapeut Tongeren, cognitieve gedragstherapie, EMDR-therapeut, ABFT, schematherapie',
    },
    en: {
      t: 'About Anne-Lize Stassen, therapist in Tongeren | Cocoun',
      d: 'Meet Anne-Lize Stassen: a psychotherapist with years of experience with children, teens, adults, couples and families. Trained in CBT, EMDR and ABFT.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, Anne-Lize Stassen, psychotherapist Tongeren, English speaking therapist, CBT therapist Belgium, EMDR therapist, ABFT family therapy',
    },
    fr: {
      t: 'Anne-Lize Stassen, psychothérapeute à Tongres | Cocoun',
      d: "Découvrez Anne-Lize Stassen : psychothérapeute expérimentée auprès des enfants, des ados, des adultes, des couples et des familles. Formée en TCC, EMDR et ABFT.",
      k: 'Anne-Lize Stassen, psychothérapeute Tongres, thérapeute francophone, TCC, thérapeute EMDR, thérapie familiale ABFT',
    },
  },
  '/aanbod/': {
    nl: {
      t: 'Aanbod: therapie, EMDR en relatietherapie in Tongeren | Cocoun',
      d: 'Individuele therapie, EMDR, partnerrelatietherapie en familietherapie (ABFT) in Tongeren, Geel of online. Lees hoe ik werk en welke begeleiding bij je past.',
      k: 'psycholoog Tongeren, therapie Tongeren, individuele therapie, EMDR Tongeren, relatietherapie Tongeren, familietherapie, ABFT, online therapie',
    },
    en: {
      t: 'Services: therapy, EMDR and couples therapy | Cocoun',
      d: 'Individual therapy, EMDR, couples therapy and family therapy (ABFT) in Tongeren, Geel or online, in English, French or Dutch. See which support suits you.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, individual therapy, EMDR therapy Belgium, couples therapy in English, family therapy, ABFT, online therapy, therapist Tongeren',
    },
    fr: {
      t: 'Thérapie, EMDR et thérapie de couple à Tongres | Cocoun',
      d: "Thérapie individuelle, EMDR, thérapie de couple et thérapie familiale (ABFT) en français, à Tongres, Geel ou en ligne. Quel accompagnement vous convient ?",
      k: 'thérapie individuelle, EMDR Tongres, thérapie de couple Liège, thérapie familiale, ABFT, thérapie en ligne',
    },
  },
  '/aanbod/individuele-therapie/': {
    nl: {
      t: 'Individuele therapie in Tongeren en online | Cocoun',
      d: 'Individuele psychotherapie in Tongeren of online bij stress, emoties, zelfbeeld en persoonlijke groei. Krijg inzicht in je patronen en leer anders omgaan.',
      k: 'psycholoog Tongeren, individuele therapie Tongeren, psychotherapie Tongeren, gesprekstherapie, cognitieve gedragstherapie, schematherapie, ACT, coaching Tongeren',
    },
    en: {
      t: 'Individual therapy in English, Tongeren and online | Cocoun',
      d: 'Individual psychotherapy in English, French or Dutch, in Tongeren or online. For stress, emotions, self-esteem and personal growth. Understand your patterns.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, individual therapy, talk therapy in English, CBT, schema therapy, ACT, online counselling, therapist Tongeren',
    },
    fr: {
      t: 'Thérapie individuelle à Tongres et en ligne | Cocoun',
      d: 'Psychothérapie individuelle en français à Tongres ou en ligne : stress, émotions, estime de soi et développement personnel. Comprenez vos schémas et avancez.',
      k: 'thérapie individuelle, psychothérapie Tongres, TCC, thérapie des schémas, ACT, consultation en ligne, psychothérapeute Liège',
    },
  },
  '/aanbod/emdr-therapie/': {
    nl: {
      t: 'EMDR-therapie in Tongeren en Geel | Cocoun',
      d: 'EMDR-therapie in Tongeren en Geel bij trauma, angst en ingrijpende ervaringen. Herinneringen verliezen hun emotionele lading, zodat je opnieuw rust ervaart.',
      k: 'psycholoog Tongeren, EMDR Tongeren, EMDR Geel, EMDR Limburg, EMDR-therapeut, traumatherapie, trauma verwerken, angst',
    },
    en: {
      t: 'EMDR therapy in English in Tongeren and Geel | Cocoun',
      d: 'EMDR therapy in English, French or Dutch for trauma, anxiety and distressing experiences. In Tongeren and Geel, close to Maastricht. Find calm again.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, EMDR therapy Belgium, EMDR in English, EMDR therapist near Maastricht, trauma therapy, PTSD, anxiety',
    },
    fr: {
      t: 'Thérapie EMDR à Tongres, près de Liège | Cocoun',
      d: "Thérapie EMDR en français à Tongres et Geel pour traumatismes, angoisses et expériences difficiles. Les souvenirs perdent leur charge émotionnelle.",
      k: 'EMDR Tongres, EMDR Liège, thérapeute EMDR, thérapie du trauma, stress post-traumatique, angoisse',
    },
  },
  '/aanbod/relatietherapie/': {
    nl: {
      t: 'Relatietherapie voor koppels in Tongeren en Geel | Cocoun',
      d: 'Partnerrelatietherapie in Tongeren en Geel voor koppels die vastlopen in communicatie, conflicten of afstand. Samen opnieuw verbinding vinden.',
      k: 'psycholoog Tongeren, relatietherapie Tongeren, partnerrelatietherapie, koppeltherapie, relatietherapie Geel, relatietherapie Limburg, relatieproblemen, communicatie in relatie',
    },
    en: {
      t: 'Couples therapy in English in Tongeren and Geel | Cocoun',
      d: 'Couples therapy in English, French or Dutch for partners stuck in conflict, poor communication or distance. In Tongeren, Geel or online. Reconnect together.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, couples therapy Belgium, couples counselling in English, relationship therapy, marriage counselling, expat couples',
    },
    fr: {
      t: 'Thérapie de couple à Tongres, près de Liège | Cocoun',
      d: 'Thérapie de couple en français à Tongres et Geel pour les couples bloqués dans les conflits, la communication ou la distance. Retrouver le lien ensemble.',
      k: 'thérapie de couple Tongres, thérapie de couple Liège, conseiller conjugal, problèmes de couple, communication dans le couple',
    },
  },
  '/aanbod/familietherapie-abft/': {
    nl: {
      t: 'Familietherapie (ABFT) voor jongeren en ouders | Cocoun',
      d: 'Familietherapie (ABFT) in Tongeren voor jongeren en ouders bij somberheid, stress en spanningen thuis. Herstel van vertrouwen en betere communicatie.',
      k: 'psycholoog Tongeren, familietherapie Tongeren, gezinstherapie, ABFT, attachment based family therapy, ouder-kindrelatie, depressie jongeren',
    },
    en: {
      t: 'Family therapy (ABFT) for teens and parents | Cocoun',
      d: 'Attachment-Based Family Therapy (ABFT) in English, French or Dutch for teens and parents facing low mood, stress or tension at home. Rebuild trust.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, family therapy Belgium, ABFT, attachment based family therapy, teen depression, parent teen relationship',
    },
    fr: {
      t: 'Thérapie familiale (ABFT) pour ados et parents | Cocoun',
      d: "Thérapie familiale basée sur l'attachement (ABFT) en français à Tongres, pour ados et parents face au mal-être, au stress ou aux tensions familiales.",
      k: 'thérapie familiale, ABFT, thérapie familiale attachement, dépression adolescent, relation parent-ado',
    },
  },
  '/therapie/': {
    nl: {
      t: 'Waarmee kan je terecht? Therapie in Tongeren | Cocoun',
      d: 'Zoek je een psycholoog of therapeut in Tongeren? Hulp bij stress, angst, burn-out, depressie, trauma, rouw, relaties, ADHD en autisme. Bekijk alle thema’s.',
      k: 'psycholoog Tongeren, therapie Tongeren, hulp bij stress, burn-out, depressie, angst, trauma, rouw, ADHD, autisme, jongeren',
    },
    en: {
      t: 'How I can help: therapy in English, Tongeren | Cocoun',
      d: 'Therapy in English for stress, anxiety, burnout, depression, trauma, grief, relationships, ADHD and autism, and for children and teens. See all topics.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, therapy for anxiety, burnout therapy, depression, trauma, grief counselling, ADHD, autism, teen therapy, English speaking therapist',
    },
    fr: {
      t: 'Pourquoi consulter ? Psychothérapie à Tongres | Cocoun',
      d: "Psychothérapie en français pour stress, angoisse, burn-out, dépression, trauma, deuil, relations, TDAH et autisme, et pour enfants et ados. Tous les thèmes.",
      k: 'psychothérapie Tongres, stress, angoisse, burn-out, dépression, traumatisme, deuil, TDAH, autisme, adolescents',
    },
  },
  '/therapie/stress-en-angst/': {
    nl: {
      t: 'Hulp bij stress, angst en piekeren in Tongeren | Cocoun',
      d: 'Last van stress, piekeren, faalangst of paniek? Therapie in Tongeren, Geel of online voor jongeren en volwassenen uit Limburg en Maastricht.',
      k: 'psycholoog Tongeren, stress therapie Tongeren, angst, angststoornis, paniekaanvallen, piekeren, faalangst, hulp bij stress Limburg',
    },
    en: {
      t: 'Therapy for stress and anxiety in English | Cocoun',
      d: 'Struggling with stress, worry, performance anxiety or panic? Therapy in English in Tongeren or online, for teens and adults near Maastricht and Liège.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, anxiety therapy, stress counselling, panic attacks, overthinking, performance anxiety, English speaking therapist',
    },
    fr: {
      t: 'Thérapie du stress et de l’angoisse à Tongres | Cocoun',
      d: "Stress, ruminations, peur de l'échec ou crises de panique ? Thérapie en français à Tongres ou en ligne, pour ados et adultes de la région de Liège.",
      k: 'thérapie angoisse, gestion du stress, crise de panique, anxiété, peur de l’échec, psychothérapeute Liège',
    },
  },
  '/therapie/burn-out-en-depressie/': {
    nl: {
      t: 'Hulp bij burn-out en depressie in Tongeren | Cocoun',
      d: 'Begeleiding bij burn-out en depressieve klachten in Tongeren, Geel of online. Voor volwassenen en jongeren uit Limburg en Maastricht. Stap voor stap herstellen.',
      k: 'psycholoog Tongeren, burn-out therapie Tongeren, burn-out begeleiding Limburg, depressie hulp, somberheid, overspannen',
    },
    en: {
      t: 'Burnout and depression therapy in English | Cocoun',
      d: 'Support for burnout and depression in English, French or Dutch, in Tongeren or online. For adults and teens near Maastricht, Liège and Brussels.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, burnout therapy, burnout coaching, depression therapy, low mood, English speaking therapist Belgium',
    },
    fr: {
      t: 'Burn-out et dépression : aide à Tongres | Cocoun',
      d: "Accompagnement du burn-out et de la dépression en français à Tongres ou en ligne. Pour adultes et ados de la région de Liège. Retrouver l'énergie pas à pas.",
      k: 'burn-out thérapie, accompagnement burn-out Liège, dépression, épuisement professionnel, psychothérapeute Tongres',
    },
  },
  '/therapie/trauma-en-verlies/': {
    nl: {
      t: 'Hulp bij trauma, rouw en verlies in Tongeren | Cocoun',
      d: 'Therapie bij trauma, rouw en verlies in Tongeren, Geel of online. Samen werken aan verwerking en rust, met EMDR waar dat past.',
      k: 'psycholoog Tongeren, traumatherapie Tongeren, rouwtherapie, rouwbegeleiding, verlies verwerken, trauma verwerken, EMDR, PTSS',
    },
    en: {
      t: 'Trauma and grief therapy in English | Cocoun',
      d: 'Therapy for trauma, grief and loss in English, French or Dutch, in Tongeren or online. Working towards healing and calm, with EMDR where it fits.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, trauma therapy, grief counselling, bereavement, loss, PTSD, EMDR, English speaking therapist',
    },
    fr: {
      t: 'Thérapie du trauma et du deuil à Tongres | Cocoun',
      d: "Thérapie en français pour traumatismes, deuil et perte, à Tongres ou en ligne. Avancer vers l'apaisement, avec l'EMDR si c'est indiqué.",
      k: 'thérapie trauma, accompagnement deuil, perte, stress post-traumatique, EMDR Liège',
    },
  },
  '/therapie/relaties-en-communicatie/': {
    nl: {
      t: 'Relatieproblemen en communicatie: hulp in Tongeren | Cocoun',
      d: 'Loop je vast in je relatie of in communicatie met anderen? Relatietherapie en begeleiding in Tongeren en Geel voor meer begrip, verbinding en rust.',
      k: 'psycholoog Tongeren, relatieproblemen, relatietherapie Tongeren, communicatieproblemen, koppeltherapie, partnerrelatietherapie, conflicten',
    },
    en: {
      t: 'Help with relationships and communication | Cocoun',
      d: 'Stuck in your relationship or in communicating with others? Relationship therapy in English, French or Dutch in Tongeren, Geel or online.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, relationship problems, relationship therapy, communication problems, couples counselling, conflict',
    },
    fr: {
      t: 'Problèmes de couple et communication à Tongres | Cocoun',
      d: "Bloqué dans votre relation ou dans la communication avec les autres ? Thérapie relationnelle en français à Tongres ou en ligne, pour plus de compréhension.",
      k: 'problèmes de couple, thérapie relationnelle, communication, thérapie de couple Liège, conflits',
    },
  },
  '/therapie/jongeren/': {
    nl: {
      t: 'Therapie voor kinderen en jongeren in Tongeren | Cocoun',
      d: 'Therapie en coaching voor kinderen, jongeren en jongvolwassenen in Tongeren en online: faalangst, stress, zelfbeeld, school en studiekeuze.',
      k: 'psycholoog Tongeren, kinderpsycholoog Tongeren, jeugdpsycholoog, kindertherapie Tongeren, jongerentherapie, therapie voor tieners, faalangst, examenstress, studiekeuze, kinderpsychotherapie Limburg',
    },
    en: {
      t: 'Therapy for children and teens in English | Cocoun',
      d: 'Looking for a child psychologist or therapist in English? Support for children, teens and European School pupils: anxiety, stress, self-esteem and school.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, child psychologist in English, child therapist in English, teen therapy, therapist for European School pupils, exam stress, performance anxiety, expat children',
    },
    fr: {
      t: 'Thérapie pour enfants et ados à Tongres | Cocoun',
      d: "Thérapie et coaching en français pour enfants, ados et jeunes adultes, à Tongres ou en ligne : peur de l'échec, stress, estime de soi, école et orientation.",
      k: 'psychothérapeute enfant, thérapie ado, psy ado Liège, peur de l’échec, stress des examens, orientation scolaire',
    },
  },
  '/therapie/emoties-en-zelfbeeld/': {
    nl: {
      t: 'Hulp bij zelfbeeld, onzekerheid en emoties | Cocoun',
      d: 'Last van onzekerheid, een negatief zelfbeeld of heftige emoties? Therapie en coaching in Tongeren en online voor meer zelfvertrouwen en rust.',
      k: 'psycholoog Tongeren, zelfbeeld verbeteren, onzekerheid, zelfvertrouwen, emoties reguleren, perfectionisme, coaching Tongeren',
    },
    en: {
      t: 'Help with self-esteem and emotions in English | Cocoun',
      d: 'Struggling with insecurity, low self-esteem or overwhelming emotions? Therapy and coaching in English in Tongeren or online for more confidence.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, self-esteem therapy, insecurity, confidence, emotional regulation, perfectionism, English speaking coach',
    },
    fr: {
      t: 'Estime de soi, insécurité et émotions | Cocoun',
      d: "Manque de confiance, image de soi négative ou émotions envahissantes ? Thérapie et coaching en français à Tongres ou en ligne pour plus de sérénité.",
      k: 'estime de soi, confiance en soi, insécurité, gestion des émotions, perfectionnisme, coaching Tongres',
    },
  },
  '/therapie/neurodiversiteit/': {
    nl: {
      t: 'Begeleiding bij ADHD, autisme en hoogbegaafdheid | Cocoun',
      d: 'Begeleiding bij ADHD, autisme en hoogbegaafdheid in Tongeren en online, voor kinderen, jongeren en volwassenen. Met aandacht voor sterktes en uitdagingen.',
      k: 'psycholoog Tongeren, begeleiding ADHD Tongeren, autisme begeleiding, hoogbegaafdheid, neurodiversiteit, ASS, coaching ADHD',
    },
    en: {
      t: 'Support for ADHD, autism and giftedness | Cocoun',
      d: 'Support for ADHD, autism and giftedness in English, French or Dutch, in Tongeren or online. For children, teens and adults, building on strengths.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, ADHD support, autism support, giftedness, neurodiversity, ADHD coaching in English',
    },
    fr: {
      t: 'Accompagnement TDAH, autisme et haut potentiel | Cocoun',
      d: "Accompagnement du TDAH, de l'autisme et du haut potentiel en français à Tongres ou en ligne, pour enfants, ados et adultes, en partant des forces.",
      k: 'accompagnement TDAH, autisme, haut potentiel, HPI, neurodiversité, coaching TDAH',
    },
  },
  '/psychotherapie-geel/': {
    nl: {
      t: 'Psychotherapie in Geel: EMDR en relatietherapie | Cocoun',
      d: 'Op zoek naar een psycholoog of psychotherapeut in Geel? Individuele therapie, EMDR en partnerrelatietherapie in de ZorgToren, in het NL, FR en EN.',
      k: 'psycholoog Geel, psychotherapeut Geel, psychotherapie Geel, EMDR Geel, relatietherapie Geel, ZorgToren Geel, therapie Kempen',
    },
    en: {
      t: 'Therapist in Geel: EMDR and couples therapy | Cocoun',
      d: 'English-speaking psychotherapist in Geel: individual therapy, EMDR and couples therapy at the ZorgToren, by Anne-Lize Stassen. Also in French and Dutch.',
      k: 'psychologist Geel, English speaking psychologist Belgium, therapist Geel, English speaking therapist Antwerp province, EMDR Geel, couples therapy Geel, ZorgToren',
    },
    fr: {
      t: 'Psychothérapeute à Geel : EMDR et thérapie de couple | Cocoun',
      d: 'Psychothérapeute francophone à Geel : thérapie individuelle, EMDR et thérapie de couple au ZorgToren, par Anne-Lize Stassen. Aussi en néerlandais et anglais.',
      k: 'psychothérapeute Geel, EMDR Geel, thérapie de couple Geel, psychothérapeute francophone Anvers',
    },
  },
  '/samenwerkingen/': {
    nl: {
      t: 'Samenwerkingen: Europese Scholen, ZorgToren, Ameno | Cocoun',
      d: 'Cocoun werkt samen met de Europese Scholen, de ZorgToren in Geel en Ameno HR. Begeleiding in het Nederlands, Frans en Engels, in de praktijk of online.',
      k: 'psycholoog Tongeren, Europese Scholen therapie, ZorgToren Geel, Ameno HR, meertalige therapeut, internationale gezinnen, welzijn op het werk',
    },
    en: {
      t: 'European Schools, ZorgToren and Ameno | Cocoun',
      d: 'Cocoun works with the European Schools, the ZorgToren in Geel and Ameno HR. Support for international families in English, French or Dutch, in person or online.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, European School therapist, European School pupils counselling, multilingual therapist Belgium, international families, expat support, workplace wellbeing',
    },
    fr: {
      t: 'Écoles européennes, ZorgToren et Ameno | Cocoun',
      d: 'Cocoun collabore avec les Écoles européennes, le ZorgToren à Geel et Ameno HR. Accompagnement en français, anglais ou néerlandais, au cabinet ou en ligne.',
      k: 'Écoles européennes psychothérapeute, élèves école européenne, thérapeute multilingue, familles internationales, bien-être au travail',
    },
  },
  '/lezingen-en-workshops/': {
    nl: {
      t: 'Lezingen en workshops over mentale gezondheid | Cocoun',
      d: 'Lezingen, workshops en studiedagen over mentale gezondheid, relaties en veerkracht, voor scholen, zorgprofessionals, bedrijven en verenigingen.',
      k: 'psycholoog Tongeren, lezing mentale gezondheid, spreker mentaal welzijn, workshop welzijn, studiedag scholen, teambuilding, gastspreker Limburg',
    },
    en: {
      t: 'Talks and workshops on mental health | Cocoun',
      d: 'Talks, workshops and study days on mental health, relationships and resilience, in English, French or Dutch, for schools, professionals and companies.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, mental health speaker, wellbeing workshop, talk for schools, team training, keynote speaker Belgium',
    },
    fr: {
      t: 'Conférences et ateliers sur la santé mentale | Cocoun',
      d: 'Conférences, ateliers et journées d’étude sur la santé mentale, les relations et la résilience, en français, pour écoles, professionnels et entreprises.',
      k: 'conférence santé mentale, atelier bien-être, conférencière, formation écoles, team building',
    },
  },
  '/lezingen-en-workshops/lezingen/': {
    nl: {
      t: 'Lezingen over mentale gezondheid en relaties | Cocoun',
      d: 'Boek een lezing over mentale gezondheid, relaties of persoonlijke ontwikkeling voor je organisatie, school of vereniging. Praktisch, interactief en op maat.',
      k: 'psycholoog Tongeren, lezing mentale gezondheid, lezing burn-out, lezing opvoeding, spreker welzijn, lezing school',
    },
    en: {
      t: 'Talks on mental health and relationships | Cocoun',
      d: 'Book a talk on mental health, relationships or personal growth for your organisation, school or association. Practical, interactive and tailored.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, mental health talk, burnout talk, parenting talk, wellbeing speaker',
    },
    fr: {
      t: 'Conférences sur la santé mentale et les relations | Cocoun',
      d: 'Réservez une conférence sur la santé mentale, les relations ou le développement personnel pour votre organisation ou école. Pratique et sur mesure.',
      k: 'conférence santé mentale, conférence burn-out, conférence parentalité, intervenante bien-être',
    },
  },
  '/lezingen-en-workshops/onder-het-oppervlak/': {
    nl: {
      t: 'Workshop Onder het oppervlak: emotioneel welzijn | Cocoun',
      d: 'Interactieve workshop over emotioneel welzijn, verbinding en groepsdynamiek, voor teams, scholen, verenigingen en groepen.',
      k: 'psycholoog Tongeren, workshop emotioneel welzijn, workshop groepsdynamiek, teamworkshop, workshop school',
    },
    en: {
      t: 'Workshop Beneath the Surface: emotional wellbeing | Cocoun',
      d: 'An interactive workshop on emotional wellbeing, connection and group dynamics, for teams, schools, associations and groups.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, emotional wellbeing workshop, group dynamics, team workshop, school workshop',
    },
    fr: {
      t: 'Atelier Sous la surface : bien-être émotionnel | Cocoun',
      d: 'Atelier interactif sur le bien-être émotionnel, le lien et la dynamique de groupe, pour équipes, écoles, associations et groupes.',
      k: 'atelier bien-être émotionnel, dynamique de groupe, atelier équipe, atelier école',
    },
  },
  '/lezingen-en-workshops/trainingen-en-workshops/': {
    nl: {
      t: 'Trainingen, teambuilding en workshops op maat | Cocoun',
      d: 'Teambuilding, studiedagen en workshops op maat voor scholen, teams en organisaties, rond communicatie, welzijn en veerkracht.',
      k: 'psycholoog Tongeren, training communicatie, teambuilding welzijn, studiedag leerkrachten, workshop veerkracht, training op maat',
    },
    en: {
      t: 'Tailor-made training and team workshops | Cocoun',
      d: 'Team building, study days and tailor-made workshops for schools, teams and organisations on communication, wellbeing and resilience.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, communication training, team building, resilience workshop, staff training',
    },
    fr: {
      t: 'Formations et ateliers d’équipe sur mesure | Cocoun',
      d: "Team building, journées d'étude et ateliers sur mesure pour écoles, équipes et organisations, autour de la communication, du bien-être et de la résilience.",
      k: 'formation communication, team building, atelier résilience, formation sur mesure',
    },
  },
  '/blog/': {
    nl: {
      t: 'Blog over stress, faalangst, opvoeding en therapie | Cocoun',
      d: 'Artikels en verhalen van psychotherapeut Anne-Lize Stassen over stress, faalangst, trauma, opvoeding en wat therapie kan betekenen.',
      k: 'psycholoog Tongeren, blog psychotherapie, faalangst, stress, opvoeding, therapie ervaring',
    },
    en: {
      t: 'Blog on stress, anxiety, parenting and therapy | Cocoun',
      d: 'Articles and stories by psychotherapist Anne-Lize Stassen about stress, performance anxiety, trauma, parenting and what therapy can do.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, therapy blog, performance anxiety, stress, parenting',
    },
    fr: {
      t: 'Blog : stress, angoisse, parentalité et thérapie | Cocoun',
      d: "Articles et récits de la psychothérapeute Anne-Lize Stassen sur le stress, la peur de l'échec, le trauma, la parentalité et l'apport de la thérapie.",
      k: 'blog psychothérapie, peur de l’échec, stress, parentalité',
    },
  },
  '/blog/brief-van-een-ouder/': {
    nl: {
      t: 'Faalangst bij een tiener: brief van een ouder | Cocoun',
      d: 'Onze dochter van 17 verkrampte volledig tijdens een presentatie op school. Een ouder vertelt hoe de begeleiding bij Cocoun hielp tegen faalangst.',
      k: 'psycholoog Tongeren, faalangst tiener, faalangst presentatie, faalangst begeleiding, ervaring therapie',
    },
    en: {
      t: 'Performance anxiety in a teen: a parent’s letter | Cocoun',
      d: 'Our 17-year-old daughter froze completely during a presentation at school. A parent describes how support at Cocoun helped with performance anxiety.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, performance anxiety teenager, presentation anxiety, teen therapy experience',
    },
    fr: {
      t: "Peur de l'échec chez une ado : lettre d'un parent | Cocoun",
      d: "Notre fille de 17 ans s'est figée pendant une présentation à l'école. Un parent raconte comment l'accompagnement chez Cocoun l'a aidée.",
      k: 'peur de l’échec ado, anxiété de performance, témoignage thérapie',
    },
  },
  '/blog/soms-helpt-het-gewoon-als-iemand-meekijkt/': {
    nl: {
      t: 'Wanneer naar een therapeut? Soms helpt meekijken | Cocoun',
      d: 'Soms zit je vast in gedachten, gevoelens of patronen waar je zelf niet meer uitkomt. Dan kan het helpen dat iemand met je meekijkt.',
      k: 'psycholoog Tongeren, wanneer naar therapeut, hulp zoeken, vastzitten in patronen, eerste stap therapie',
    },
    en: {
      t: 'When to see a therapist? Sometimes it just helps | Cocoun',
      d: 'Sometimes you get stuck in thoughts, feelings or patterns you can no longer untangle alone. Then it can help to have someone look along with you.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, when to see a therapist, asking for help, first step therapy',
    },
    fr: {
      t: 'Quand consulter ? Un regard extérieur peut aider | Cocoun',
      d: "Parfois, on reste bloqué dans des pensées, des émotions ou des schémas dont on ne sort plus seul. Un regard extérieur peut alors aider.",
      k: 'quand consulter un psy, demander de l’aide, premier pas thérapie',
    },
  },
  '/blog/hoe-cocoun-groeide/': {
    nl: {
      t: 'Hoe Cocoun groeide: tien jaar therapie in Tongeren | Cocoun',
      d: 'Al vele jaren begeleid ik kinderen, jongeren en gezinnen. Over luisteren zonder oordeel, blijven bijleren en waarom jongvolwassenen opnieuw aankloppen.',
      k: 'psycholoog Tongeren, Cocoun Tongeren, Anne-Lize Stassen, therapie jongeren, tien jaar Cocoun',
    },
    en: {
      t: 'How Cocoun grew: ten years of therapy in Tongeren | Cocoun',
      d: 'For many years I have supported children, teens and families. About listening without judgement, continuing to learn and why young adults come back.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, Cocoun, Anne-Lize Stassen, therapy for young people',
    },
    fr: {
      t: 'Comment Cocoun a grandi : dix ans à Tongres | Cocoun',
      d: "Depuis de nombreuses années, j'accompagne enfants, ados et familles. Sur l'écoute sans jugement, la formation continue et ces jeunes adultes qui reviennent.",
      k: 'Cocoun Tongres, Anne-Lize Stassen, thérapie jeunes',
    },
  },
  '/contact/': {
    nl: {
      t: 'Afspraak maken bij een psychotherapeut in Tongeren | Cocoun',
      d: 'Op zoek naar een psycholoog of therapeut? Maak een afspraak bij Cocoun in Tongeren, Geel of online. Bel 0473 77 87 93 of stuur een bericht.',
      k: 'psycholoog Tongeren, psycholoog Limburg, psycholoog Maastricht, Belgische psycholoog, afspraak psychotherapeut Tongeren, afspraak therapie, contact Cocoun, Herenweg Tongeren',
    },
    en: {
      t: 'Book a therapy appointment in English | Cocoun',
      d: 'Looking for a psychologist or therapist who speaks English? Book an appointment in Tongeren, Geel or online. Call +32 473 77 87 93 or send a message.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, psychologist near Maastricht, psychologist Brussels online, book therapy appointment, English speaking therapist contact, therapist Tongeren',
    },
    fr: {
      t: 'Prendre rendez-vous chez un psychothérapeute | Cocoun',
      d: 'Prenez rendez-vous chez Cocoun à Tongres, Geel ou en ligne, en français. Appelez le +32 473 77 87 93 ou envoyez un message : réponse sous 2 jours ouvrables.',
      k: 'rendez-vous psychothérapeute, prendre rendez-vous psy, psychothérapeute Tongres contact',
    },
  },
  '/ervaringen/': {
    nl: {
      t: 'Ervaringen en reviews van cliënten | Cocoun Tongeren',
      d: 'Anonieme ervaringen van cliënten, ouders en verwijzers met de begeleiding door Anne-Lize Stassen bij Cocoun in Tongeren.',
      k: 'psycholoog Tongeren, ervaringen Cocoun, reviews psychotherapeut Tongeren, ervaring therapie',
    },
    en: {
      t: 'Client experiences and reviews | Cocoun',
      d: 'Anonymous experiences of clients, parents and referrers with the support by Anne-Lize Stassen at Cocoun in Tongeren.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, Cocoun reviews, therapist reviews, client experiences',
    },
    fr: {
      t: 'Témoignages et avis de clients | Cocoun',
      d: "Témoignages anonymes de clients, de parents et de professionnels sur l'accompagnement d'Anne-Lize Stassen chez Cocoun à Tongres.",
      k: 'avis Cocoun, témoignages psychothérapeute, avis thérapie',
    },
  },
  '/veelgestelde-vragen/': {
    nl: {
      t: 'Veelgestelde vragen over therapie bij Cocoun | Tongeren',
      d: 'Vragen voor je naar een psycholoog of psychotherapeut gaat? Over afspraken, online sessies, talen, EMDR, relatietherapie, jongeren, tarieven en terugbetaling.',
      k: 'psycholoog Tongeren, veelgestelde vragen therapie, terugbetaling psychotherapie, tarief psychotherapeut, online therapie, wachtlijst',
    },
    en: {
      t: 'Frequently asked questions about therapy | Cocoun',
      d: 'Answers about therapy at Cocoun: booking, online sessions, languages, EMDR, couples therapy, young people, fees and reimbursement in Belgium.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, therapy FAQ, therapy fees Belgium, reimbursement therapy Belgium, online therapy in English',
    },
    fr: {
      t: 'Questions fréquentes sur la thérapie | Cocoun',
      d: 'Réponses sur la thérapie chez Cocoun : rendez-vous, séances en ligne, langues, EMDR, thérapie de couple, jeunes, tarifs et remboursement.',
      k: 'questions thérapie, tarif psychothérapeute, remboursement psychothérapie, thérapie en ligne',
    },
  },
  '/nieuws-en-onderzoek/': {
    nl: {
      t: 'Nieuws en onderzoek over mentale gezondheid | Cocoun',
      d: 'Recent nieuws en onderzoek over burn-out, depressie, angst, trauma en EMDR, en over de terugbetaling van psychologische zorg in België, kort samengevat.',
      k: 'psycholoog Tongeren, nieuws mentale gezondheid, onderzoek burn-out, depressie onderzoek, EMDR onderzoek, terugbetaling psycholoog België',
    },
    en: {
      t: 'News and research on mental health | Cocoun',
      d: 'Recent news and research on burnout, depression, anxiety, trauma and EMDR, and on reimbursement of psychological care in Belgium, briefly summarised.',
      k: 'psychologist Tongeren, English speaking psychologist Belgium, mental health news, burnout research, depression research, EMDR research, Belgium',
    },
    fr: {
      t: 'Actualités et recherche en santé mentale | Cocoun',
      d: 'Actualités et recherches récentes sur le burn-out, la dépression, l’angoisse, le trauma et l’EMDR, et le remboursement des soins psychologiques en Belgique.',
      k: 'actualités santé mentale, recherche burn-out, dépression, EMDR, remboursement psy Belgique',
    },
  },
  '/privacy/': {
    nl: { t: 'Privacyverklaring | Cocoun', d: 'Hoe Cocoun omgaat met je persoonsgegevens, op de website en in de praktijk, volgens de AVG (GDPR).', k: 'privacy Cocoun, AVG, GDPR' },
    en: { t: 'Privacy statement | Cocoun', d: 'How Cocoun handles your personal data, on the website and in the practice, in line with the GDPR.', k: 'privacy, GDPR' },
    fr: { t: 'Déclaration de confidentialité | Cocoun', d: 'Comment Cocoun traite vos données personnelles, sur le site et au cabinet, conformément au RGPD.', k: 'confidentialité, RGPD' },
  },
};
