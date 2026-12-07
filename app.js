/* ============================================================
   CONFIG – les 3 seules valeurs à remplir pour brancher le paiement
   ============================================================ */
const CONFIG = {
  gumroadProductId: "DHMf78a9yPLxm2vB_mFe_w==",   // ID du produit Gumroad (onglet « Content » ou « Advanced » du produit)
  gumroadUrl: "",  // PAUSE déc. 2026 (ancien lien : https://sharplaughs.gumroad.com/l/jutmvh)         // lien d'achat, ex. https://sharplaughs.gumroad.com/l/carnetkm
  priceCad: 4.99,                                  // prix réel de l'abonnement sur Gumroad (facturé en dollars canadiens)
  fxUrl: "https://api.frankfurter.dev/v1/latest?base=USD&symbols=CAD",   // taux de la Banque centrale européenne, mis à jour chaque jour ouvrable
  fxDefault: 1.42,                                 // taux de secours si le service ne répond pas
  freeTripsPerMonth: 12,
  // Offre bundle (boutique) : produit Gumroad à achat unique « CarnetKM Pro – 3 mois ». Vide = offre désactivée.
  trialProductId: "I8J8z95Rh2C1NEKmF2uRag==",   // CarnetKM Pro – 3 mois offerts (sharplaughs.gumroad.com/l/tiaqnu)
  trialDays: 90,
  // Sauvegarde Google Drive (Pro) : ID client OAuth « Application Web » de Google Cloud. Vide = fonction affichée « bientôt ».
  googleClientId: "441558243218-510r99f0h6trs9bd7t2nmjc08t7fafcb.apps.googleusercontent.com"
};

/* ---------- i18n ---------- */
const T = {
fr:{
 hero_h:"Ton registre de km, prêt pour ton comptable",
 hero_p:"30 secondes par jour. CarnetKM calcule ta portion affaires, te donne les montants à inscrire sur ton T2125 et ton TP-80, et garde tout en sécurité dans ton Google Drive.",
 odo_cap:"Kilomètres d'affaires en {y}", odo_sub_none:"Ajoute un premier trajet pour partir le compteur.", odo_sub:"{n} trajets, portion affaires {p}",
 tab_trips:"Trajets", tab_exp:"Dépenses", tab_sum:"Sommaire", tab_pro:"Pro",
 trips_h:"Ajouter un trajet", f_date:"Date", f_type:"Type", type_b:"Affaires", type_p:"Perso",
 f_purpose:"But du déplacement", f_from:"Départ", f_to:"Destination", f_km:"Kilomètres",
 odo_more:"Calculer avec l'odomètre", f_o1:"Odomètre au départ", f_o2:"Odomètre à l'arrivée",
 f_fav:"Garder comme trajet fréquent", add_trip:"Ajouter le trajet",
 purposes:["Livraison Uber Eats","Livraison DoorDash","Livraison Skip","Livraison de colis","Route de livraison","Transport de passagers","Rencontre client","Achat de fournitures","Banque ou comptable"],
 err_date:"Choisis une date.", err_km:"Entre les kilomètres, ou l'odomètre au départ et à l'arrivée.", err_odo:"L'odomètre à l'arrivée doit être plus grand qu'au départ.", err_dest:"Entre la destination : c'est exigé dans un registre de déplacements d'affaires.", err_purpose:"Entre le but du déplacement : c'est exigé dans un registre de déplacements d'affaires.",
 trip_added:"Trajet ajouté.", limit:"Tu as atteint {n} trajets ce mois-ci, la limite de la version gratuite. Passe à Pro pour continuer sans limite.",
 no_trips:"Aucun trajet pour l'instant. Ajoute celui d'aujourd'hui pour commencer ton registre.", del:"Supprimer", del_sure:"Confirmer la suppression",
 biz:"affaires", perso:"Perso", km:"km",
 exp_h:"Ajouter une dépense", f_cat:"Catégorie", f_amt:"Montant payé ($)", f_note:"Note (facultatif)", f_tax:"Le montant inclut les taxes de vente", add_exp:"Ajouter la dépense",
 hint_pro:"Comptée selon ta portion affaires.", hint_full:"Comptée à 100 % : dépense d'affaires seulement.",
 err_amt:"Entre un montant plus grand que zéro.", exp_added:"Dépense ajoutée.", no_exp:"Aucune dépense pour l'instant. Garde aussi tes reçus : il faut les conserver six ans.",
 cats:{fuel:"Essence ou recharge",maint:"Entretien et réparations",ins:"Assurance",plate:"Immatriculation et permis",lease:"Location du véhicule",interest:"Intérêts sur le prêt auto",wash:"Lavage",othv:"Autre frais du véhicule",park:"Stationnement et péages (affaires)",phone:"Cellulaire (part affaires)",gear:"Équipement de livraison",fees:"Frais de plateforme",othb:"Autre dépense d'affaires"},
 sum_h:"Sommaire de l'année", f_year:"Année", f_yo1:"Odomètre au 1er janvier", f_yo2:"Odomètre au 31 décembre", f_name:"Ton nom (pour le registre)", f_veh:"Véhicule", f_prov:"Province", f_reg:"Je suis inscrit aux taxes de vente",
 s_biz:"Kilomètres d'affaires", s_tot:"Kilomètres totaux de l'année", s_tot_est:"Kilomètres totaux (trajets notés)", s_pct:"Portion affaires", s_veh:"Frais du véhicule", s_vehd:"Frais du véhicule déductibles", s_full:"Autres dépenses d'affaires", s_tax:"Taxes de vente récupérables (estimation)", s_gst:"dont TPS", s_qst:"dont TVQ", s_ded:"Dépenses déductibles estimées",
 warn_odo:"Entre ton odomètre au début et à la fin de l'année pour une portion affaires exacte. En attendant, le calcul utilise seulement les trajets notés.", warn_odo_bad:"L'odomètre de fin d'année est plus petit que celui du début. Vérifie les deux chiffres.", warn_over:"Tes kilomètres d'affaires dépassent le total de l'odomètre. Vérifie tes entrées.",
 sum_note:"Estimation pour t'aider à préparer ta déclaration. L'amortissement du véhicule (DPA) et les plafonds sur la location et les intérêts ne sont pas calculés ici. Valide les montants avec ton comptable.",
 b_print:"Imprimer le registre (PDF)", b_csvt:"Exporter les trajets (CSV)", b_csve:"Exporter les dépenses (CSV)", pro_only:"L'export fait partie de Pro. Va dans l'onglet Pro pour l'activer.",
 pro_h:"Gratuit ou Pro", free_t:"Gratuit", per_month:"par mois",
 free_list:["{n} trajets par mois","Dépenses illimitées","Sommaire de l'année à l'écran","Sauvegarde manuelle dans un fichier"],
 pro_list:["Sauvegarde automatique dans ton Google Drive : téléphone perdu, registre intact","Dossier impôt : les montants ligne par ligne pour le T2125 et le TP-80","Trajets illimités","Registre PDF avec photos des reçus pour ton comptable","Export CSV","Trajets fréquents en un clic et TPS/TVQ détaillées"],
 fx_day:"≈ {c} au taux du {d}", fx_approx:"≈ {c} (taux approximatif)", fx_note:"7 jours gratuits pour essayer. Facturé par Gumroad, en dollars canadiens. Annule quand tu veux.", plans_alt:"ou 26,99 $ CA / 6 mois · 49,99 $ CA / an (2 mois gratuits)",
 buy:"Essayer Pro 7 jours gratuits", launch:"Nouvelle version en préparation. L'abonnement Pro est en pause : en attendant, toutes les fonctions sont ouvertes gratuitement.", pause:"Nouvelle version en préparation · L'abonnement Pro est en pause et toutes les fonctions sont gratuites en attendant.", pro_on:"Pro est actif sur cet appareil. Merci!", pro_off:"Tu utilises la version gratuite.",
 lic_h:"Tu es déjà abonné?", lic_l:"Clé de licence reçue par courriel", lic_b:"Activer Pro", lic_checking:"Vérification…", lic_ok:"Pro est activé.", lic_bad:"Cette clé n'est pas valide pour CarnetKM.", lic_ended:"Cet abonnement est terminé. Réabonne-toi pour réactiver Pro.", lic_trial_on:"Pro est actif jusqu'au {d} : tes 3 mois offerts avec ton bundle.", lic_trial_over:"Tes 3 mois offerts sont terminés. Abonne-toi pour garder Pro.", lic_trial_keep:"Pour garder Pro après cette date, abonne-toi :",
 lic_net:"Impossible de joindre le serveur de licences. Vérifie ta connexion et réessaie.", lic_empty:"Colle ta clé de licence.", lic_remove:"Retirer la clé de cet appareil",
 bk_h:"Sauvegarde manuelle", bk_p:"Sans la sauvegarde automatique, tout reste dans le navigateur de cet appareil. Fais une sauvegarde de temps en temps, surtout avant de changer de téléphone. La sauvegarde contient tes trajets, tes dépenses et les photos de tes reçus, mais pas ta clé de licence : garde le courriel de Gumroad pour réactiver Pro.", bk_save:"Sauvegarder mes données", bk_load:"Restaurer une sauvegarde", bk_ok:"Sauvegarde restaurée.", bk_bad:"Ce fichier n'est pas une sauvegarde CarnetKM.", bk_confirm:"Remplacer les données de cet appareil par celles de la sauvegarde?", bk_yes:"Remplacer", bk_no:"Annuler",
 cl_h:"Sauvegarde automatique dans ton Google Drive", cl_p:"Ton registre et tes reçus sont copiés tout seuls dans ton propre Google Drive, dans un dossier réservé à CarnetKM. Téléphone perdu ou changé : tu te reconnectes et tout revient. Tu peux aussi l'ouvrir sur un deuxième appareil.",
 cl_pro:"La sauvegarde automatique fait partie de Pro.", cl_on:"Connecter mon Google Drive", cl_now:"Sauvegarder maintenant", cl_resume:"Reprendre la sauvegarde", cl_off:"Déconnecter Google Drive",
 cl_busy:"Sauvegarde en cours…", cl_ok:"Tout est sauvegardé · dernière fois le {d}", cl_paused:"Sauvegarde en pause : Google demande de reconfirmer l'accès environ une fois par heure. Touche le bouton pour reprendre.", cl_net:"Impossible de joindre Google Drive. Tes données restent sur l'appareil; on réessaiera.", cl_denied:"La connexion à Google Drive n'a pas été autorisée.",
 cl_pill_ok:"☁ Sauvegardé", cl_pill_busy:"☁ Sauvegarde…", cl_pill_paused:"☁ En pause", cl_pill_err:"☁ Hors ligne",
 tx_h:"Dossier impôt {y}", tx_p:"Les montants à inscrire sur tes formulaires de travailleur autonome. Donne cette page à ton comptable, ou recopie-les toi-même.",
 tx_fed:"Fédéral · formulaire T2125", tx_qc:"Québec · formulaire TP-80", tx_lock:"Les montants ligne par ligne font partie de Pro.", tx_unlock:"Débloquer avec Pro",
 tx_a_biz:"Tableau A · kilomètres d'affaires", tx_a_tot:"Tableau A · kilomètres totaux", tx_a_lease:"Tableau A · location du véhicule", tx_a_reg:"Tableau A · immatriculation, permis et assurance", tx_a_int:"Tableau A · intérêts sur le prêt auto", tx_a_fuel:"Tableau A · carburant, entretien, réparations et autres frais", tx_a_park:"Tableau A · stationnement d'affaires (100 %)",
 tx_9281:"Ligne 9281 · frais de véhicule à moteur (sans la DPA)", tx_9220:"Ligne 9220 · services publics (cellulaire)", tx_8811:"Ligne 8811 · fournitures", tx_9270:"Ligne 9270 · autres dépenses (frais de plateforme et autres)",
 tx_301:"Ligne 301 · pourcentage d'utilisation pour l'entreprise", tx_314:"Ligne 314 · frais de location", tx_315:"Ligne 315 · immatriculation, permis et assurance", tx_316:"Ligne 316 · intérêts", tx_317:"Ligne 317 · carburant, entretien et réparation", tx_318:"Ligne 318 · total des lignes 314 à 317 × ligne 301", tx_319:"Ligne 319 · stationnement pour l'entreprise", tx_220:"Ligne 220 · frais de véhicule à moteur (ligne 330)", tx_226:"Ligne 226 · fournitures", tx_238:"Ligne 238 · télécommunications (cellulaire)", tx_246:"Ligne 246 · autres dépenses (frais de plateforme et autres)",
 tx_note:"Pas inclus : la déduction pour amortissement (DPA) et les plafonds des intérêts et de la location. Si tu loues ton auto ou as un prêt auto, ton comptable doit appliquer ces plafonds. Si tu es inscrit aux taxes, les montants excluent les taxes récupérables.",
 tx_odo:"Entre ton odomètre du 1er janvier et du 31 décembre dans le sommaire : sans eux, le pourcentage d'affaires est seulement une estimation.",
 faq_h:"Questions fréquentes",
 day_h:"Mon quart de travail", day_p:"Au début de ton quart, entre l'odomètre en partant. À la fin, entre celui à l'arrivée : le trajet se crée tout seul. Jour, soir ou nuit, ça marche pareil.",
 day_o1:"Odomètre au départ", day_o2:"Odomètre à l'arrivée", day_to:"Secteur ou destination", day_start:"Démarrer mon quart", day_end:"Terminer mon quart", day_cancel:"Annuler le quart",
 day_on:"Quart en cours depuis {t} · odomètre au départ {o}", day_err_o1:"Entre l'odomètre au départ.", day_err_o2:"Entre l'odomètre à l'arrivée.", day_done:"Quart terminé : {k} km ajoutés à ton registre.",
 edit:"Modifier", dup:"Dupliquer", save_edit:"Enregistrer les modifications", cancel:"Annuler", trip_saved:"Trajet modifié.", exp_saved:"Dépense modifiée.", trip_dup:"Trajet copié à la date d'aujourd'hui.", exp_dup:"Dépense copiée à la date d'aujourd'hui.", editing:"Modification en cours",
 rc_l:"Photo du reçu", rc_add:"Prendre ou choisir une photo", rc_change:"Changer la photo", rc_rm:"Retirer la photo", rc_pro:"La photo des reçus fait partie de Pro. Va dans l'onglet Pro pour l'activer.", rc_bad:"Impossible de lire cette image. Essaie une photo JPEG ou PNG.", rc_view:"Reçu", rc_close:"Fermer", rc_busy:"Préparation de la photo…", p_rc:"Reçus",
 ch_km:"Km d'affaires par mois", ch_exp:"Dépenses par mois",
 faq:[
  ["Qu'est-ce qu'un registre de kilométrage doit contenir?","Pour chaque déplacement d'affaires : la date, la destination, le but du déplacement et le nombre de kilomètres parcourus. Note aussi l'odomètre de ton véhicule au début et à la fin de l'année, pour connaître ton kilométrage total. CarnetKM te demande exactement ces renseignements."],
  ["Je suis travailleur autonome. Est-ce que je peux déduire 0,73 $ du kilomètre?","Non. Ce taux (0,73 $ pour les 5 000 premiers kilomètres en 2026, puis 0,67 $) sert aux allocations qu'un employeur verse à ses employés. Un travailleur autonome déduit ses dépenses réelles de véhicule, multipliées par sa portion affaires : kilomètres d'affaires divisés par kilomètres totaux de l'année."],
  ["Est-ce que le trajet entre la maison et le travail compte?","En général, non : aller de chez toi à ton lieu de travail habituel est un déplacement personnel. Si ton domicile est ton lieu d'affaires principal, les déplacements vers tes clients ou tes livraisons sont des déplacements d'affaires. En cas de doute, demande à ton comptable."],
  ["Pourquoi il n'y a pas de suivi GPS?","Parce que tu n'en as pas besoin pour avoir un registre valable, et qu'un GPS qui roule en arrière-plan vide ta batterie et te suit partout. Ici, tu notes ta route à la fin de ta journée : odomètre au départ, odomètre à l'arrivée, c'est réglé."],
  ["Où sont gardées mes données?","Dans le navigateur de ton appareil. Avec Pro, tu peux aussi activer la sauvegarde automatique : une copie va dans ton propre Google Drive, dans un dossier réservé à CarnetKM que l'app est seule à voir. Tes données ne passent jamais par un serveur à nous. Ta clé de licence est vérifiée auprès de Gumroad, notre service de paiement."],
  ["Qu'est-ce que le dossier impôt?","Avec Pro, CarnetKM te donne les montants déjà classés selon les lignes des formulaires de travailleur autonome : ligne 9281 du T2125 au fédéral, ligne 220 du TP-80 au Québec, plus le cellulaire, les fournitures et les autres dépenses. Tu les recopies ou tu donnes la page à ton comptable. La déduction pour amortissement reste à calculer à part."],
  ["Combien de temps dois-je garder mon registre et mes reçus?","Six ans après la fin de l'année d'imposition visée. Exporte ton registre en PDF à la fin de chaque année et range-le avec tes reçus."]
 ],
 foot_1:"CarnetKM est un outil d'aide à la tenue de registre. Il ne remplace pas les conseils d'un comptable ou d'un fiscaliste, et il n'est affilié ni à Revenu Québec ni à l'Agence du revenu du Canada.",
 foot_2:"Limites 2026 fixées par le ministère des Finances du Canada : coût en capital de 39 000 $ pour un véhicule de tourisme, location déductible de 1 100 $ par mois, intérêts déductibles de 350 $ par mois.",
 foot_3:"Un produit SharpLaughs.", foot_priv:"Confidentialité",
 p_title:"Registre de kilométrage", p_name:"Nom", p_veh:"Véhicule", p_year:"Année", p_o1:"Odomètre au début", p_o2:"Odomètre à la fin", p_gen:"Produit avec CarnetKM le {d}. Conserver six ans avec les reçus.",
 c_date:"Date", c_type:"Type", c_from:"Départ", c_to:"Destination", c_purpose:"But", c_km:"Km", c_o1:"Odo départ", c_o2:"Odo arrivée", c_cat:"Catégorie", c_amt:"Montant", c_taxi:"Taxes incluses", c_note:"Note", yes:"oui", no:"non",
 provs:{QC:"Québec",ON:"Ontario",BC:"Colombie-Britannique",AB:"Alberta",MB:"Manitoba",SK:"Saskatchewan",NS:"Nouvelle-Écosse",NB:"Nouveau-Brunswick",NL:"Terre-Neuve-et-Labrador",PE:"Île-du-Prince-Édouard",TR:"Territoires"}
},
en:{
 hero_h:"Your mileage log, ready for your accountant",
 hero_p:"30 seconds a day. CarnetKM works out your business-use share, gives you the amounts for your T2125 and TP-80, and keeps everything safe in your Google Drive.",
 odo_cap:"Business kilometres in {y}", odo_sub_none:"Add a first trip to start the counter.", odo_sub:"{n} trips, business use {p}",
 tab_trips:"Trips", tab_exp:"Expenses", tab_sum:"Summary", tab_pro:"Pro",
 trips_h:"Add a trip", f_date:"Date", f_type:"Type", type_b:"Business", type_p:"Personal",
 f_purpose:"Purpose of the trip", f_from:"From", f_to:"Destination", f_km:"Kilometres",
 odo_more:"Work it out from the odometer", f_o1:"Odometer at start", f_o2:"Odometer at end",
 f_fav:"Keep as a frequent trip", add_trip:"Add trip",
 purposes:["Uber Eats delivery","DoorDash delivery","Skip delivery","Parcel delivery","Delivery route","Passenger rides","Client meeting","Supplies run","Bank or accountant"],
 err_date:"Pick a date.", err_km:"Enter the kilometres, or the odometer at start and end.", err_odo:"The end odometer must be higher than the start.", err_dest:"Enter the destination: a business logbook requires it.", err_purpose:"Enter the purpose of the trip: a business logbook requires it.",
 trip_added:"Trip added.", limit:"You've reached {n} trips this month, the limit of the free version. Go Pro to keep logging without a limit.",
 no_trips:"No trips yet. Add today's to start your logbook.", del:"Delete", del_sure:"Confirm delete",
 biz:"business", perso:"Personal", km:"km",
 exp_h:"Add an expense", f_cat:"Category", f_amt:"Amount paid ($)", f_note:"Note (optional)", f_tax:"The amount includes sales tax", add_exp:"Add expense",
 hint_pro:"Counted at your business-use share.", hint_full:"Counted at 100%: business-only expense.",
 err_amt:"Enter an amount greater than zero.", exp_added:"Expense added.", no_exp:"No expenses yet. Keep your receipts too: you need to hold on to them for six years.",
 cats:{fuel:"Fuel or charging",maint:"Maintenance and repairs",ins:"Insurance",plate:"Licence and registration",lease:"Vehicle lease",interest:"Car loan interest",wash:"Car wash",othv:"Other vehicle cost",park:"Parking and tolls (business)",phone:"Cell phone (business share)",gear:"Delivery gear",fees:"Platform fees",othb:"Other business expense"},
 sum_h:"Year summary", f_year:"Year", f_yo1:"Odometer on January 1", f_yo2:"Odometer on December 31", f_name:"Your name (for the logbook)", f_veh:"Vehicle", f_prov:"Province", f_reg:"I'm registered for sales tax",
 s_biz:"Business kilometres", s_tot:"Total kilometres for the year", s_tot_est:"Total kilometres (logged trips)", s_pct:"Business use", s_veh:"Vehicle costs", s_vehd:"Deductible vehicle costs", s_full:"Other business expenses", s_tax:"Recoverable sales tax (estimate)", s_gst:"of which GST", s_qst:"of which QST", s_ded:"Estimated deductible expenses",
 warn_odo:"Enter your odometer at the start and end of the year for an exact business-use share. Until then, the math uses logged trips only.", warn_odo_bad:"The year-end odometer is lower than the start. Check both numbers.", warn_over:"Your business kilometres are higher than the odometer total. Check your entries.",
 sum_note:"An estimate to help you prepare your return. Capital cost allowance (CCA) and the caps on lease and interest costs are not calculated here. Confirm the amounts with your accountant.",
 b_print:"Print the logbook (PDF)", b_csvt:"Export trips (CSV)", b_csve:"Export expenses (CSV)", pro_only:"Export is part of Pro. Open the Pro tab to turn it on.",
 pro_h:"Free or Pro", free_t:"Free", per_month:"per month",
 free_list:["{n} trips per month","Unlimited expenses","Year summary on screen","Manual backup to a file"],
 pro_list:["Automatic backup to your Google Drive: lose your phone, keep your logbook","Tax package: line-by-line amounts for the T2125 and TP-80","Unlimited trips","PDF logbook with receipt photos for your accountant","CSV export","One-tap frequent trips and detailed GST/QST"],
 fx_day:"≈ {c} at the {d} rate", fx_approx:"≈ {c} (approximate rate)", fx_note:"7-day free trial. Billed by Gumroad, in Canadian dollars. Cancel anytime.", plans_alt:"or CA$26.99 / 6 months · CA$49.99 / year (2 months free)",
 buy:"Try Pro free for 7 days", launch:"A new version is in the works. The Pro subscription is paused: in the meantime, every feature is free.", pause:"New version in the works · The Pro subscription is paused and every feature is free in the meantime.", pro_on:"Pro is active on this device. Thank you!", pro_off:"You're on the free version.",
 lic_h:"Already subscribed?", lic_l:"Licence key from your email receipt", lic_b:"Activate Pro", lic_checking:"Checking…", lic_ok:"Pro is activated.", lic_bad:"This key isn't valid for CarnetKM.", lic_ended:"This subscription has ended. Subscribe again to reactivate Pro.", lic_trial_on:"Pro is active until {d}: your 3 free months with your bundle.", lic_trial_over:"Your 3 free months are over. Subscribe to keep Pro.", lic_trial_keep:"To keep Pro after that date, subscribe:",
 lic_net:"Can't reach the licence server. Check your connection and try again.", lic_empty:"Paste your licence key.", lic_remove:"Remove the key from this device",
 bk_h:"Manual backup", bk_p:"Without automatic backup, everything stays in this device's browser. Save a backup now and then, especially before switching phones. The backup holds your trips, expenses and receipt photos, but not your licence key: keep the Gumroad email to reactivate Pro.", bk_save:"Back up my data", bk_load:"Restore a backup", bk_ok:"Backup restored.", bk_bad:"This file isn't a CarnetKM backup.", bk_confirm:"Replace this device's data with the backup?", bk_yes:"Replace", bk_no:"Cancel",
 cl_h:"Automatic backup to your Google Drive", cl_p:"Your logbook and receipts are copied automatically to your own Google Drive, in a folder reserved for CarnetKM. Lost or new phone: sign back in and everything comes back. You can also open it on a second device.",
 cl_pro:"Automatic backup is part of Pro.", cl_on:"Connect my Google Drive", cl_now:"Back up now", cl_resume:"Resume backup", cl_off:"Disconnect Google Drive",
 cl_busy:"Backing up…", cl_ok:"Everything is backed up · last time {d}", cl_paused:"Backup paused: Google asks you to reconfirm access about once an hour. Tap the button to resume.", cl_net:"Can't reach Google Drive. Your data stays on this device; we'll try again.", cl_denied:"Access to Google Drive wasn't allowed.",
 cl_pill_ok:"☁ Backed up", cl_pill_busy:"☁ Backing up…", cl_pill_paused:"☁ Paused", cl_pill_err:"☁ Offline",
 tx_h:"Tax package {y}", tx_p:"The amounts to enter on your self-employment forms. Hand this page to your accountant, or copy them in yourself.",
 tx_fed:"Federal · Form T2125", tx_qc:"Quebec · Form TP-80", tx_lock:"Line-by-line amounts are part of Pro.", tx_unlock:"Unlock with Pro",
 tx_a_biz:"Chart A · business kilometres", tx_a_tot:"Chart A · total kilometres", tx_a_lease:"Chart A · vehicle lease", tx_a_reg:"Chart A · licence, registration and insurance", tx_a_int:"Chart A · car loan interest", tx_a_fuel:"Chart A · fuel, maintenance, repairs and other costs", tx_a_park:"Chart A · business parking (100%)",
 tx_9281:"Line 9281 · motor vehicle expenses (not including CCA)", tx_9220:"Line 9220 · utilities (cell phone)", tx_8811:"Line 8811 · supplies", tx_9270:"Line 9270 · other expenses (platform fees and other)",
 tx_301:"Line 301 · business-use percentage", tx_314:"Line 314 · lease costs", tx_315:"Line 315 · registration, licence and insurance", tx_316:"Line 316 · interest", tx_317:"Line 317 · fuel, maintenance and repairs", tx_318:"Line 318 · total of lines 314 to 317 × line 301", tx_319:"Line 319 · business parking", tx_220:"Line 220 · motor vehicle expenses (line 330)", tx_226:"Line 226 · supplies", tx_238:"Line 238 · telecommunications (cell phone)", tx_246:"Line 246 · other expenses (platform fees and other)",
 tx_note:"Not included: capital cost allowance (CCA) and the caps on interest and lease costs. If you lease your car or have a car loan, your accountant needs to apply those caps. If you're registered for sales tax, amounts exclude recoverable tax.",
 tx_odo:"Enter your odometer on January 1 and December 31 in the summary: without them, the business-use share is only an estimate.",
 faq_h:"Common questions",
 day_h:"My shift", day_p:"At the start of your shift, enter the odometer as you leave. At the end, enter it when you're back: the trip is created for you. Day, evening or night, it works the same.",
 day_o1:"Odometer at start", day_o2:"Odometer at end", day_to:"Area or destination", day_start:"Start my shift", day_end:"End my shift", day_cancel:"Cancel the shift",
 day_on:"Shift started at {t} · start odometer {o}", day_err_o1:"Enter the start odometer.", day_err_o2:"Enter the end odometer.", day_done:"Shift ended: {k} km added to your logbook.",
 edit:"Edit", dup:"Duplicate", save_edit:"Save changes", cancel:"Cancel", trip_saved:"Trip updated.", exp_saved:"Expense updated.", trip_dup:"Trip copied to today's date.", exp_dup:"Expense copied to today's date.", editing:"Editing",
 rc_l:"Receipt photo", rc_add:"Take or choose a photo", rc_change:"Change the photo", rc_rm:"Remove the photo", rc_pro:"Receipt photos are part of Pro. Open the Pro tab to turn it on.", rc_bad:"Can't read this image. Try a JPEG or PNG photo.", rc_view:"Receipt", rc_close:"Close", rc_busy:"Preparing the photo…", p_rc:"Receipts",
 ch_km:"Business km per month", ch_exp:"Expenses per month",
 faq:[
  ["What does a mileage logbook need to contain?","For each business trip: the date, the destination, the purpose and the number of kilometres driven. Also record your vehicle's odometer at the start and end of the year so you know your total kilometres. CarnetKM asks for exactly these details."],
  ["I'm self-employed. Can I deduct $0.73 per kilometre?","No. That rate ($0.73 for the first 5,000 kilometres in 2026, then $0.67) is for allowances an employer pays to employees. A self-employed person deducts actual vehicle expenses multiplied by the business-use share: business kilometres divided by total kilometres for the year."],
  ["Does driving from home to work count?","Usually not: going from home to your regular place of work is personal driving. If your home is your main place of business, trips to clients or deliveries are business trips. When in doubt, ask your accountant."],
  ["Why is there no GPS tracking?","Because you don't need it for a valid logbook, and a GPS running in the background drains your battery and follows you everywhere. Here you log your route at the end of the day: odometer at start, odometer at end, done."],
  ["Where is my data kept?","In your device's browser. With Pro you can also turn on automatic backup: a copy goes to your own Google Drive, in a folder reserved for CarnetKM that only the app can see. Your data never goes through a server of ours. Your licence key is checked with Gumroad, our payment provider."],
  ["What is the tax package?","With Pro, CarnetKM gives you the amounts already sorted by the lines of the self-employment forms: line 9281 of the federal T2125, line 220 of Quebec's TP-80, plus cell phone, supplies and other expenses. Copy them in or hand the page to your accountant. Capital cost allowance is still calculated separately."],
  ["How long do I keep my logbook and receipts?","Six years after the end of the tax year they relate to. Export your logbook to PDF at the end of each year and file it with your receipts."]
 ],
 foot_1:"CarnetKM is a record-keeping aid. It does not replace advice from an accountant or tax professional, and it is not affiliated with Revenu Québec or the Canada Revenue Agency.",
 foot_2:"2026 limits set by the Department of Finance Canada: $39,000 capital cost for a passenger vehicle, $1,100 per month deductible lease cost, $350 per month deductible interest.",
 foot_3:"A SharpLaughs product.", foot_priv:"Privacy",
 p_title:"Mileage logbook", p_name:"Name", p_veh:"Vehicle", p_year:"Year", p_o1:"Odometer at start", p_o2:"Odometer at end", p_gen:"Produced with CarnetKM on {d}. Keep for six years with your receipts.",
 c_date:"Date", c_type:"Type", c_from:"From", c_to:"Destination", c_purpose:"Purpose", c_km:"Km", c_o1:"Odo start", c_o2:"Odo end", c_cat:"Category", c_amt:"Amount", c_taxi:"Tax included", c_note:"Note", yes:"yes", no:"no",
 provs:{QC:"Quebec",ON:"Ontario",BC:"British Columbia",AB:"Alberta",MB:"Manitoba",SK:"Saskatchewan",NS:"Nova Scotia",NB:"New Brunswick",NL:"Newfoundland and Labrador",PE:"Prince Edward Island",TR:"Territories"}
}};

/* ---------- tax tables ----------
   tot = taxes de vente totales sur le prix; rec = partie récupérable par un inscrit (TPS/TVH, + TVQ au Québec) */
const PROV = {
  QC:{tot:14.975,rec:14.975,gst:5,qst:9.975}, ON:{tot:13,rec:13}, NS:{tot:14,rec:14}, NB:{tot:15,rec:15},
  NL:{tot:15,rec:15}, PE:{tot:15,rec:15}, BC:{tot:12,rec:5}, MB:{tot:12,rec:5}, SK:{tot:11,rec:5}, AB:{tot:5,rec:5}, TR:{tot:5,rec:5}
};
/* mode p = au prorata de la portion affaires; f = 100 % affaires. tax = taxes de vente habituellement incluses */
const CATS = {
  fuel:{m:"p",tax:1}, maint:{m:"p",tax:1}, ins:{m:"p",tax:0}, plate:{m:"p",tax:0}, lease:{m:"p",tax:1}, interest:{m:"p",tax:0},
  wash:{m:"p",tax:1}, othv:{m:"p",tax:1}, park:{m:"f",tax:1}, phone:{m:"f",tax:1}, gear:{m:"f",tax:1}, fees:{m:"f",tax:0}, othb:{m:"f",tax:1}
};

/* ---------- state ---------- */
const KEY = "carnetkm.v1";
const blank = () => ({app:"carnetkm",v:1,lang:null,settings:{name:"",vehicle:"",prov:"QC",registered:false},odo:{},trips:[],expenses:[],favs:[],day:null,dayPrefs:{purpose:"",to:""},license:null,del:{},mt:0});
let S = blank();
function load(){
  try{ const raw = localStorage.getItem(KEY); if(raw){ const o = JSON.parse(raw); if(o && o.app==="carnetkm"){
    // Les données locales passent par le même nettoyage qu'une sauvegarde importée (une ancienne importation piégée y est neutralisée).
    S = sanitizeState(o, true); S.license = sanitizeLicense(o.license);
  } } }catch(e){ S = blank(); }
  if(!S.lang) S.lang = (navigator.language||"fr").toLowerCase().startsWith("en") ? "en" : "fr";
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} if(typeof cloudSoon==="function") cloudSoon(); }
function saveMeta(){ S.mt = Date.now(); save(); }
const tomb = id => { S.del[id] = Date.now(); };

/* ---------- nettoyage des données (localStorage et sauvegardes importées) ---------- */
// Identifiant accepté : celui que produit uid() (base 36). Tout autre identifiant est régénéré, ainsi que les doublons.
const ID_RE = /^[a-z0-9]{1,24}$/;
function idFixer(){ const seen = new Set(); return v => { let id = typeof v==="string" && ID_RE.test(v) && !seen.has(v) ? v : uid(); while(seen.has(id)) id = uid(); seen.add(id); return id; }; }
const okDate = d => typeof d==="string" && /^\d{4}-\d{2}-\d{2}$/.test(d);
const optNum = v => (v===null || v===undefined || v==="" || !isFinite(+v)) ? null : +v;
const stamp = v => (typeof v==="number" && isFinite(v) && v > 0 && v <= Date.now() + 864e5) ? v : 0;
const str = (v, n) => String(v==null ? "" : v).slice(0, n);
function sanitizeState(o, keepNullLang){
  const clean = blank(); const s = (o && typeof o.settings==="object" && o.settings) || {};
  clean.lang = o.lang==="en" ? "en" : (o.lang==="fr" ? "fr" : (keepNullLang ? null : "fr"));
  clean.settings = {name:str(s.name,60), vehicle:str(s.vehicle,60), prov:Object.prototype.hasOwnProperty.call(PROV, s.prov)?s.prov:"QC", registered:!!s.registered};
  const tid = idFixer(), eid = idFixer(), fid = idFixer();
  clean.trips = (Array.isArray(o.trips)?o.trips:[]).filter(x=>x && okDate(x.date) && isFinite(+x.km) && +x.km>0).map(x=>({id:tid(x.id),date:x.date,type:x.type==="p"?"p":"b",from:str(x.from,80),to:str(x.to,80),purpose:str(x.purpose,80),km:round1(+x.km),o1:optNum(x.o1),o2:optNum(x.o2),u:stamp(x.u)}));
  clean.expenses = (Array.isArray(o.expenses)?o.expenses:[]).filter(x=>x && okDate(x.date) && isFinite(+x.amount) && +x.amount>0).map(x=>({id:eid(x.id),date:x.date,cat:Object.prototype.hasOwnProperty.call(CATS, x.cat)?x.cat:"othb",amount:Math.round(+x.amount*100)/100,taxIncl:!!x.taxIncl,note:str(x.note,80),u:stamp(x.u)}));
  clean.favs = (Array.isArray(o.favs)?o.favs:[]).filter(x=>x && isFinite(+x.km) && +x.km>0).slice(0,30).map(x=>({id:fid(x.id),from:str(x.from,80),to:str(x.to,80),purpose:str(x.purpose,80),km:round1(+x.km),type:x.type==="p"?"p":"b"}));
  const d = o.day;
  if(d && typeof d==="object" && okDate(d.date) && isFinite(+d.o1) && +d.o1>=0) clean.day = {date:d.date, t:(typeof d.t==="number"&&isFinite(d.t))?d.t:Date.now(), o1:+d.o1, purpose:str(d.purpose,80), to:str(d.to,80)};
  const dp = (o.dayPrefs && typeof o.dayPrefs==="object") ? o.dayPrefs : {};
  clean.dayPrefs = {purpose:str(dp.purpose,80), to:str(dp.to,80)};
  if(o.del && typeof o.del==="object"){ const lim = Date.now() - 400*864e5; for(const k in o.del){ const v = stamp(o.del[k]); if(ID_RE.test(k) && v > lim) clean.del[k] = v; } }
  clean.mt = stamp(o.mt);
  if(o.odo && typeof o.odo==="object") for(const y in o.odo){ if(/^\d{4}$/.test(y)){ const v=o.odo[y]||{}; clean.odo[y]={start:optNum(v.start),end:optNum(v.end)}; } }
  return clean;
}
function sanitizeLicense(L){
  if(!L || typeof L!=="object" || typeof L.key!=="string" || !L.key.trim()) return null;
  const trial = L.kind==="trial";
  return {key:L.key.trim().slice(0,100), ok:L.ok===true, verifiedAt:(typeof L.verifiedAt==="number" && isFinite(L.verifiedAt)) ? L.verifiedAt : 0,
          kind:trial?"trial":"sub", until:(trial && typeof L.until==="number" && isFinite(L.until)) ? L.until : 0};
}
// Sauvegarde exportée : tout sauf la licence (la clé reste sur cet appareil).
function exportState(){ const o = JSON.parse(JSON.stringify(S)); delete o.license; return o; }
function syncState(){ const o = exportState(); delete o.day; delete o.dayPrefs; delete o.lang; return o; }

/* ---------- photos des reçus (IndexedDB, sur l'appareil seulement) ---------- */
const RC = new Set();                  // identifiants des dépenses qui ont une photo
const RC_RE = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, RC_MAX = 4e6;
let dbP = null;
function db(){
  if(!dbP) dbP = new Promise((res, rej)=>{
    if(!("indexedDB" in window)) return rej(new Error("no idb"));
    const r = indexedDB.open("carnetkm", 1);
    r.onupgradeneeded = ()=> r.result.createObjectStore("receipts");
    r.onsuccess = ()=> res(r.result); r.onerror = ()=> rej(r.error);
  });
  return dbP;
}
async function idb(mode, fn){
  const d = await db();
  return new Promise((res, rej)=>{ const tx = d.transaction("receipts", mode); const st = tx.objectStore("receipts"); const r = fn(st);
    tx.oncomplete = ()=> res(r && r.result); tx.onerror = ()=> rej(tx.error); tx.onabort = ()=> rej(tx.error); });
}
const rcGet = id => idb("readonly", st => st.get(id));
const rcPut = (id, url) => idb("readwrite", st => st.put(url, id)).then(()=>RC.add(id));
const rcDel = id => idb("readwrite", st => st.delete(id)).then(()=>RC.delete(id));
async function rcLoadKeys(){ try{ const ks = await idb("readonly", st => st.getAllKeys()); RC.clear(); (ks||[]).forEach(k=>RC.add(k)); }catch(e){} }
// Photo réduite (1400 px max, JPEG) pour rester légère sur le téléphone et dans la sauvegarde.
function shrink(file){
  return new Promise((res, rej)=>{
    const fr = new FileReader();
    fr.onerror = ()=> rej(fr.error);
    fr.onload = ()=>{ const img = new Image(); img.onerror = ()=> rej(new Error("img"));
      img.onload = ()=>{ const M = 1400, k = Math.min(1, M/Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(img.naturalWidth*k)); c.height = Math.max(1, Math.round(img.naturalHeight*k));
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0,0,c.width,c.height); g.drawImage(img, 0, 0, c.width, c.height);
        res(c.toDataURL("image/jpeg", 0.72)); };
      img.src = fr.result; };
    fr.readAsDataURL(file);
  });
}

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const t = (k, v) => { let s = T[S.lang][k]; if(typeof s === "string" && v) for(const x in v) s = s.replace("{"+x+"}", v[x]); return s; };
const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const loc = () => S.lang === "fr" ? "fr-CA" : "en-CA";
const nKm = n => new Intl.NumberFormat(loc(),{minimumFractionDigits:1,maximumFractionDigits:1}).format(n);
const nMoney = n => new Intl.NumberFormat(loc(),{style:"currency",currency:"CAD"}).format(n);
const nPct = n => new Intl.NumberFormat(loc(),{style:"percent",maximumFractionDigits:1}).format(n);
const today = () => { const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const round1 = n => Math.round(n*10)/10;
const num = v => { const n = parseFloat(String(v).replace(",",".")); return isFinite(n) ? n : null; };
let year = new Date().getFullYear();

function configured(){ return !!(CONFIG.gumroadProductId && CONFIG.gumroadUrl); }
// Politique d'expiration (inchangée) : 14 jours de grâce hors ligne, revérification après 3 jours.
// Une date de vérification future (au-delà d'une tolérance d'horloge de 5 min), nulle ou invalide est refusée.
// Limite connue : ce contrôle s'exécute dans le navigateur et reste contournable par un utilisateur technique (F1 non résolu).
const LIC_GRACE = 14*864e5, LIC_RECHECK = 3*864e5, CLOCK_SKEW = 5*60e3;
function validStamp(v){ return typeof v==="number" && isFinite(v) && v > 0 && v <= Date.now() + CLOCK_SKEW; }
function licenseActive(){
  const L = S.license; if(!L || L.ok!==true || !validStamp(L.verifiedAt)) return false;
  if(L.kind==="trial" && !(L.until > Date.now())) return false;   // 3 mois offerts : s'arrête à la date de fin
  return (Date.now() - L.verifiedAt) < LIC_GRACE;
}
function trialOver(){ const L = S.license; return !!(L && L.kind==="trial" && L.ok===true && !(L.until > Date.now())); }
function isPro(){ return !configured() || licenseActive(); }

/* ---------- calculations ---------- */
function calc(y){
  const trips = S.trips.filter(x => x.date.slice(0,4) == y);
  const exps = S.expenses.filter(x => x.date.slice(0,4) == y);
  const biz = round1(trips.filter(x=>x.type==="b").reduce((a,x)=>a+x.km,0));
  const per = round1(trips.filter(x=>x.type==="p").reduce((a,x)=>a+x.km,0));
  const o = S.odo[y] || {};
  const hasOdo = o.start!=null && o.end!=null;
  const odoBad = hasOdo && o.end < o.start;
  const odoTotal = hasOdo && !odoBad ? o.end - o.start : null;
  const total = odoTotal!=null && odoTotal>0 ? odoTotal : round1(biz+per);
  const over = odoTotal!=null && odoTotal>0 && biz > odoTotal;
  const pct = total>0 ? Math.min(1, biz/total) : 0;
  const P = PROV[S.settings.prov] || PROV.QC;
  let veh=0, full=0, taxVeh=0, taxFull=0;
  for(const e of exps){
    const c = CATS[e.cat] || CATS.othb;
    const tax = e.taxIncl ? e.amount * P.rec / (100 + P.tot) : 0;
    if(c.m==="p"){ veh += e.amount; taxVeh += tax; } else { full += e.amount; taxFull += tax; }
  }
  const reg = !!S.settings.registered;
  const taxRec = reg ? taxVeh*pct + taxFull : 0;
  const vehDed = (veh - (reg?taxVeh:0)) * pct;
  const fullDed = full - (reg?taxFull:0);
  return {trips,exps,biz,per,total,pct,hasOdo,odoBad,over,odoTotal,veh,full,vehDed,fullDed,taxRec,
          gst: P.qst ? taxRec*P.gst/P.rec : null, qst: P.qst ? taxRec*P.qst/P.rec : null, ded: vehDed+fullDed, nBiz: trips.filter(x=>x.type==="b").length};
}

/* ---------- dossier impôt : montants par ligne du T2125 (fédéral) et du TP-80 (Québec) ----------
   Sources : ARC, guide T4002 (lignes 8811, 9220, 9270, 9281; stationnement d'affaires ajouté en entier au tableau A);
   Revenu Québec, exemple d'un livreur (lignes 220, 226, 238; partie 4, lignes 301 à 330). */
const PACK = {lease:"lease", plate:"reg", ins:"reg", interest:"int", fuel:"fuel", maint:"fuel", wash:"fuel", othv:"fuel", park:"park", phone:"phone", gear:"gear", fees:"other", othb:"other"};
function taxPack(y){
  const c = calc(y), P = PROV[S.settings.prov] || PROV.QC, reg = !!S.settings.registered;
  const g = {lease:0, reg:0, int:0, fuel:0, park:0, phone:0, gear:0, other:0};
  for(const e of c.exps){ const net = e.amount - (reg && e.taxIncl ? e.amount * P.rec / (100 + P.tot) : 0); g[PACK[e.cat]||"other"] += net; }
  const r2 = n => Math.round(n*100)/100;
  for(const k in g) g[k] = r2(g[k]);
  const sub = r2((g.lease + g.reg + g.int + g.fuel) * c.pct);
  return {c, g, sub, veh: r2(sub + g.park), qc: S.settings.prov==="QC"};
}
function packRows(p){
  const pct = nPct(p.c.pct), fed = [
    [t("tx_a_biz"), nKm(p.c.biz)+" km"], [t("tx_a_tot"), nKm(p.c.total)+" km"],
    [t("tx_a_lease"), nMoney(p.g.lease)], [t("tx_a_reg"), nMoney(p.g.reg)], [t("tx_a_int"), nMoney(p.g.int)], [t("tx_a_fuel"), nMoney(p.g.fuel)], [t("tx_a_park"), nMoney(p.g.park)],
    [t("tx_9281"), nMoney(p.veh), 1], [t("tx_9220"), nMoney(p.g.phone), 1], [t("tx_8811"), nMoney(p.g.gear), 1], [t("tx_9270"), nMoney(p.g.other), 1]];
  const qc = p.qc ? [
    [t("tx_301"), pct], [t("tx_314"), nMoney(p.g.lease)], [t("tx_315"), nMoney(p.g.reg)], [t("tx_316"), nMoney(p.g.int)], [t("tx_317"), nMoney(p.g.fuel)],
    [t("tx_318"), nMoney(p.sub)], [t("tx_319"), nMoney(p.g.park)],
    [t("tx_220"), nMoney(p.veh), 1], [t("tx_226"), nMoney(p.g.gear), 1], [t("tx_238"), nMoney(p.g.phone), 1], [t("tx_246"), nMoney(p.g.other), 1]] : null;
  return {fed, qc};
}
function renderPack(){
  const p = taxPack(year), R = packRows(p), pro = isPro();
  const tbl = (title, rows) => '<h3 class="txt">'+esc(title)+'</h3><div class="sum tx'+(pro?"":" locked")+'">'+rows.filter(r=>pro||r[2]).map(r=>'<div'+(r[2]?' class="key"':'')+'><span>'+esc(r[0])+'</span><b>'+esc(pro?r[1]:"•••")+'</b></div>').join("")+'</div>';
  $("packBox").innerHTML = '<h2 style="margin-top:28px">'+esc(t("tx_h",{y:year}))+(pro?'':' <span class="badge">Pro</span>')+'</h2><p class="muted small" style="margin:0 0 6px;max-width:68ch">'+esc(t("tx_p"))+'</p>'+
    (!p.c.hasOdo ? '<div class="msg warn">'+esc(t("tx_odo"))+'</div>' : '')+
    tbl(t("tx_fed"), R.fed) + (R.qc ? tbl(t("tx_qc"), R.qc) : '') +
    (pro ? '<p class="muted small" style="max-width:75ch">'+esc(t("tx_note"))+'</p>' : '<div class="msg warn">'+esc(t("tx_lock"))+' <button class="btn lane" type="button" id="bTxPro" style="margin-left:8px;min-height:38px;padding:6px 14px">'+esc(t("tx_unlock"))+'</button></div>');
}
function packPrint(){
  const p = taxPack(year), R = packRows(p);
  const tbl = (title, rows) => '<h3 class="pth">'+esc(title)+'</h3><table class="ptx"><tbody>'+rows.map(r=>'<tr'+(r[2]?' class="key"':'')+'><td>'+esc(r[0])+'</td><td class="n">'+esc(r[1])+'</td></tr>').join("")+'</tbody></table>';
  return '<section class="ppack"><h2 class="pph">'+esc(t("tx_h",{y:year}))+'</h2>'+tbl(t("tx_fed"), R.fed)+(R.qc?tbl(t("tx_qc"), R.qc):'')+'<p class="foot">'+esc(t("tx_note"))+'</p></section>';
}

/* ---------- odometer ---------- */
function drawOdo(val){
  const el = $("odo"); const v = Math.min(99999.9, Math.max(0, val));
  const s = v.toFixed(1).replace(".","").padStart(6,"0");
  if(!el.children.length){ for(let i=0;i<6;i++){ const sp=document.createElement("span"); if(i===5) sp.className="tenth"; sp.innerHTML="<i>0</i><i>0</i>"; el.appendChild(sp);} }
  [...el.children].forEach((sp,i)=>{
    const cur = sp.dataset.d || "0", nx = s[i];
    if(cur===nx){ sp.firstChild.textContent = nx; return; }
    const a = sp.children[0], b = sp.children[1];
    a.style.transition="none"; b.style.transition="none"; a.textContent=cur; b.textContent=nx; a.style.transform="translateY(0)"; b.style.transform="translateY(0)";
    void sp.offsetHeight; a.style.transition=""; b.style.transition="";
    a.style.transform="translateY(-100%)"; b.style.transform="translateY(-100%)";
    sp.dataset.d = nx;
    setTimeout(()=>{ a.style.transition="none"; b.style.transition="none"; a.textContent=nx; a.style.transform="translateY(0)"; b.style.transform="translateY(0)"; }, 520);
  });
  el.setAttribute("aria-label", nKm(v)+" km");
}

/* ---------- render ---------- */
function applyStrings(){
  document.documentElement.lang = S.lang==="fr" ? "fr-CA" : "en-CA";
  document.title = S.lang==="fr" ? "CarnetKM – Registre de kilométrage pour livreurs et travailleurs autonomes" : "CarnetKM – Mileage logbook for delivery drivers and the self-employed";
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = t(el.dataset.i));
  $("langBtn").textContent = S.lang==="fr" ? "EN" : "FR";
  $("langBtn").setAttribute("aria-label", S.lang==="fr" ? "Switch to English" : "Passer au français");
  $("purposes").innerHTML = T[S.lang].purposes.map(p=>'<option value="'+esc(p)+'">').join("");
  const cat = $("eCat").value;
  $("eCat").innerHTML = Object.keys(CATS).map(k=>'<option value="'+k+'">'+esc(T[S.lang].cats[k])+'</option>').join("");
  if(cat) $("eCat").value = cat;
  $("sProv").innerHTML = Object.keys(PROV).map(k=>'<option value="'+k+'">'+esc(T[S.lang].provs[k])+'</option>').join("");
  $("sProv").value = S.settings.prov;
  $("freeList").innerHTML = T[S.lang].free_list.map(x=>"<li>"+esc(x.replace("{n}",CONFIG.freeTripsPerMonth))+"</li>").join("");
  $("proList").innerHTML = T[S.lang].pro_list.map(x=>"<li>"+esc(x)+"</li>").join("");
  renderPrice();
  $("faqList").innerHTML = T[S.lang].faq.map(q=>"<details><summary>"+esc(q[0])+"</summary><p>"+esc(q[1])+"</p></details>").join("");
  $("yr").textContent = new Date().getFullYear();
}
function monthLabel(ym){ const [y,m]=ym.split("-"); return new Date(+y,+m-1,1).toLocaleDateString(loc(),{month:"long",year:"numeric"}); }
function dayLabel(d){ const [y,m,dd]=d.split("-"); return new Date(+y,+m-1,+dd).toLocaleDateString(loc(),{day:"numeric",month:"short"}).replace(".",""); }

function renderTrips(){
  const list = [...S.trips].sort((a,b)=> b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if(!list.length){ $("tripList").innerHTML = '<p class="empty">'+esc(t("no_trips"))+'</p>'; }
  else{
    const groups = {}; list.forEach(x=>{ (groups[x.date.slice(0,7)] = groups[x.date.slice(0,7)]||[]).push(x); });
    $("tripList").innerHTML = Object.keys(groups).sort().reverse().map(ym=>{
      const g = groups[ym]; const b = round1(g.filter(x=>x.type==="b").reduce((a,x)=>a+x.km,0));
      return '<div class="month"><div class="month-h"><b>'+esc(monthLabel(ym))+'</b><span class="muted">'+nKm(b)+' km '+esc(t("biz"))+'</span></div>'+
        g.map(x=>'<div class="item"><div class="d">'+esc(dayLabel(x.date))+'</div><div><div class="t">'+
          esc([x.from,x.to].filter(Boolean).join(" → ")||x.purpose||"—")+(x.type==="p"?'<span class="tag p">'+esc(t("perso"))+'</span>':'')+'</div>'+
          '<div class="s">'+esc(x.purpose && (x.from||x.to) ? x.purpose : "")+(x.o1!=null&&x.o2!=null?' <span>('+esc(x.o1)+' – '+esc(x.o2)+')</span>':'')+'</div></div>'+
          '<div><div class="v">'+nKm(x.km)+' km</div></div><div class="acts">'+
          '<button class="del" type="button" data-edit-trip="'+esc(x.id)+'">'+esc(t("edit"))+'</button>'+
          '<button class="del" type="button" data-dup-trip="'+esc(x.id)+'">'+esc(t("dup"))+'</button>'+
          '<button class="del" type="button" data-del-trip="'+esc(x.id)+'">'+esc(t("del"))+'</button></div></div>').join("")+'</div>';
    }).join("");
  }
  const f = $("favs");
  f.innerHTML = isPro() ? S.favs.map(x=>'<button class="chip" type="button" data-fav="'+esc(x.id)+'">'+esc((x.to||x.purpose)+", "+nKm(x.km)+" km")+'</button>').join("") : "";
  f.style.display = f.innerHTML ? "" : "none";
}
function renderExp(){
  const list = [...S.expenses].sort((a,b)=> b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  if(!list.length){ $("expList").innerHTML = '<p class="empty">'+esc(t("no_exp"))+'</p>'; return; }
  const groups = {}; list.forEach(x=>{ (groups[x.date.slice(0,7)] = groups[x.date.slice(0,7)]||[]).push(x); });
  $("expList").innerHTML = Object.keys(groups).sort().reverse().map(ym=>{
    const g = groups[ym]; const s = g.reduce((a,x)=>a+x.amount,0);
    return '<div class="month"><div class="month-h"><b>'+esc(monthLabel(ym))+'</b><span class="muted">'+nMoney(s)+'</span></div>'+
      g.map(x=>'<div class="item"><div class="d">'+esc(dayLabel(x.date))+'</div><div><div class="t">'+esc(T[S.lang].cats[x.cat]||x.cat)+
        (RC.has(x.id)?' <button class="rcchip" type="button" data-rc="'+esc(x.id)+'">'+esc(t("rc_view"))+'</button>':'')+'</div><div class="s">'+esc(x.note||"")+'</div></div>'+
        '<div><div class="v">'+nMoney(x.amount)+'</div></div><div class="acts">'+
        '<button class="del" type="button" data-edit-exp="'+esc(x.id)+'">'+esc(t("edit"))+'</button>'+
        '<button class="del" type="button" data-dup-exp="'+esc(x.id)+'">'+esc(t("dup"))+'</button>'+
        '<button class="del" type="button" data-del-exp="'+esc(x.id)+'">'+esc(t("del"))+'</button></div></div>').join("")+'</div>';
  }).join("");
}
function renderSum(){
  const years = new Set([new Date().getFullYear()]); S.trips.concat(S.expenses).forEach(x=>years.add(+x.date.slice(0,4)));
  if(!years.has(year)) year = new Date().getFullYear();
  $("sYear").innerHTML = [...years].sort((a,b)=>b-a).map(y=>'<option'+(y===year?" selected":"")+'>'+y+'</option>').join("");
  const o = S.odo[year]||{};
  if(document.activeElement!==$("sO1")) $("sO1").value = o.start!=null?o.start:"";
  if(document.activeElement!==$("sO2")) $("sO2").value = o.end!=null?o.end:"";
  if(document.activeElement!==$("sName")) $("sName").value = S.settings.name;
  if(document.activeElement!==$("sVeh")) $("sVeh").value = S.settings.vehicle;
  $("sReg").checked = !!S.settings.registered;
  const c = calc(year);
  let w = "";
  if(c.odoBad) w = t("warn_odo_bad"); else if(c.over) w = t("warn_over"); else if(!c.hasOdo) w = t("warn_odo");
  $("sumWarn").innerHTML = w ? '<div class="msg warn">'+esc(w)+'</div>' : "";
  const rows = [
    [t("s_biz"), nKm(c.biz)+" km"],
    [c.hasOdo && !c.odoBad && c.odoTotal>0 ? t("s_tot") : t("s_tot_est"), nKm(c.total)+" km"],
    [t("s_pct"), nPct(c.pct)],
    [t("s_veh"), nMoney(c.veh)],
    [t("s_vehd"), nMoney(c.vehDed)],
    [t("s_full"), nMoney(c.fullDed)]
  ];
  if(S.settings.registered){
    rows.push([t("s_tax"), nMoney(c.taxRec)]);
    if(c.gst!=null && isPro()){ rows.push([t("s_gst"), nMoney(c.gst)]); rows.push([t("s_qst"), nMoney(c.qst)]); }
  }
  $("sumBox").innerHTML = rows.map(r=>'<div><span>'+esc(r[0])+'</span><b>'+esc(r[1])+'</b></div>').join("")+
    '<div class="big"><span>'+esc(t("s_ded"))+'</span><b>'+esc(nMoney(c.ded))+'</b></div>';
  renderCharts(c);
  renderPack();
}

/* ---------- graphiques mensuels (une série, une échelle par graphique) ---------- */
function niceMax(v){ if(v<=0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); for(const m of [1,2,2.5,5,10]) if(m*p >= v) return m*p; return 10*p; }
function barChart(title, vals, fmt, cls){
  const W=360, H=170, L=8, R=8, Tp=26, B=22, iw=W-L-R, ih=H-Tp-B, bw=iw/12, max=niceMax(Math.max(...vals));
  const months = [...Array(12)].map((_,i)=> new Date(2026,i,1).toLocaleDateString(loc(),{month:"narrow"}).toUpperCase());
  const full = [...Array(12)].map((_,i)=> new Date(2026,i,1).toLocaleDateString(loc(),{month:"long"}));
  let g = '';
  [0.5,1].forEach(f=>{ const y = Tp+ih-ih*f; g += '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y+'" y2="'+y+'" class="gl"/><text x="'+L+'" y="'+(y-4)+'" class="tk">'+esc(fmt(max*f))+'</text>'; });
  g += '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+(Tp+ih)+'" y2="'+(Tp+ih)+'" class="base"/>';
  vals.forEach((v,i)=>{
    const x = L+i*bw+bw*0.18, w = bw*0.64, h = v>0 ? Math.max(2, ih*v/max) : 0, y = Tp+ih-h, r = Math.min(4, w/2, h);
    const lbl = full[i]+" : "+fmt(v);
    g += '<g class="bar" tabindex="0" aria-label="'+esc(lbl)+'"><title>'+esc(lbl)+'</title><rect x="'+(L+i*bw)+'" y="'+Tp+'" width="'+bw+'" height="'+ih+'" class="hit"/>'+
      (h ? '<path class="'+cls+'" d="M'+x+','+(Tp+ih)+'V'+(y+r)+'Q'+x+','+y+' '+(x+r)+','+y+'H'+(x+w-r)+'Q'+(x+w)+','+y+' '+(x+w)+','+(y+r)+'V'+(Tp+ih)+'Z"/>' : '')+
      '<text x="'+(L+i*bw+bw/2)+'" y="'+(H-6)+'" class="mo">'+esc(months[i])+'</text></g>';
  });
  return '<figure class="chart"><figcaption>'+esc(title)+'</figcaption><svg viewBox="0 0 '+W+' '+H+'" role="group" aria-label="'+esc(title)+'">'+g+'</svg></figure>';
}
function renderCharts(c){
  const km = Array(12).fill(0), ex = Array(12).fill(0);
  c.trips.forEach(x=>{ if(x.type==="b") km[+x.date.slice(5,7)-1] += x.km; });
  c.exps.forEach(x=>{ ex[+x.date.slice(5,7)-1] += x.amount; });
  const kmF = v => new Intl.NumberFormat(loc(),{maximumFractionDigits:0}).format(v)+" km";
  const moF = v => new Intl.NumberFormat(loc(),{style:"currency",currency:"CAD",maximumFractionDigits:0}).format(v);
  $("charts").innerHTML = barChart(t("ch_km"), km.map(round1), kmF, "bk") + barChart(t("ch_exp"), ex, moF, "be");
}

/* ---------- ma journée ---------- */
function lastOdo(){ let best = null; S.trips.forEach(x=>{ if(x.o2!=null && (best==null || x.date > best.date || (x.date===best.date && x.o2 > best.o2))) best = x; }); return best ? best.o2 : null; }
function renderDay(){
  const box = $("dayBox"), keep = id => $(id) ? $(id).value : null;
  const prev = {o1:keep("dO1"), o2:keep("dO2"), p:keep("dPurpose"), to:keep("dTo")};
  const D = S.day;
  let h = '<h3>'+esc(t("day_h"))+'</h3>';
  if(!D){
    const lo = lastOdo();
    h += '<p class="muted small" style="margin:0 0 10px">'+esc(t("day_p"))+'</p><div class="grid g4">'+
      '<div><label for="dO1">'+esc(t("day_o1"))+'</label><input type="number" id="dO1" inputmode="numeric" min="0" step="1" value="'+esc(prev.o1!=null?prev.o1:(lo!=null?lo:""))+'"></div>'+
      '<div class="half" style="grid-column:span 2"><label for="dPurpose">'+esc(t("f_purpose"))+'</label><input type="text" id="dPurpose" list="purposes" maxlength="80" autocomplete="off" value="'+esc(prev.p!=null?prev.p:(S.dayPrefs.purpose||T[S.lang].purposes[4]))+'"></div>'+
      '<div style="align-self:end"><button class="btn lane" type="button" id="bDayStart" style="width:100%">'+esc(t("day_start"))+'</button></div></div>';
  } else {
    const hm = new Date(D.t).toLocaleTimeString(loc(),{hour:"2-digit",minute:"2-digit"});
    h += '<div class="daylive"><span class="dot" aria-hidden="true"></span>'+esc(t("day_on",{t:hm,o:new Intl.NumberFormat(loc()).format(D.o1)}))+'</div>'+
      '<div class="grid g4" style="margin-top:10px">'+
      '<div><label for="dO2">'+esc(t("day_o2"))+'</label><input type="number" id="dO2" inputmode="numeric" min="0" step="1" value="'+esc(prev.o2!=null?prev.o2:"")+'"></div>'+
      '<div class="half" style="grid-column:span 2"><label for="dTo">'+esc(t("day_to"))+'</label><input type="text" id="dTo" maxlength="80" autocomplete="off" value="'+esc(prev.to!=null?prev.to:(D.to||S.dayPrefs.to||""))+'"></div>'+
      '<div style="align-self:end"><button class="btn" type="button" id="bDayEnd" style="width:100%">'+esc(t("day_end"))+'</button></div></div>'+
      '<button class="del" type="button" id="bDayCancel" style="margin:8px 0 0">'+esc(t("day_cancel"))+'</button>';
  }
  box.innerHTML = h + '<div id="dayMsg" role="status"></div>';
}
function dayStart(){
  const o1 = num($("dO1").value), purpose = $("dPurpose").value.trim();
  if(o1==null || o1<0) return flash($("dayMsg"),"err",t("day_err_o1"));
  if(!purpose) return flash($("dayMsg"),"err",t("err_purpose"));
  S.day = {date:today(), t:Date.now(), o1, purpose, to:S.dayPrefs.to||""}; S.dayPrefs.purpose = purpose; save(); renderDay();
}
function dayEnd(){
  const D = S.day, o2 = num($("dO2").value), to = $("dTo").value.trim(), m = $("dayMsg");
  if(o2==null) return flash(m,"err",t("day_err_o2"));
  if(o2<=D.o1) return flash(m,"err",t("err_odo"));
  if(!to) return flash(m,"err",t("err_dest"));
  if(!isPro() && monthCount(D.date.slice(0,7)) >= CONFIG.freeTripsPerMonth) return flash(m,"warn",t("limit",{n:CONFIG.freeTripsPerMonth}));
  const km = round1(o2-D.o1);
  S.trips.push({id:uid(),date:D.date,type:"b",from:"",to,purpose:D.purpose,km,o1:D.o1,o2,u:Date.now()});
  S.dayPrefs.to = to; S.day = null; save();
  renderDay(); renderTrips(); renderSum(); renderHero(); flash($("dayMsg"),"ok",t("day_done",{k:nKm(km)}));
}
const monthCount = (ym, exceptId) => S.trips.filter(x=>x.date.slice(0,7)===ym && x.id!==exceptId).length;

/* ---------- mode modification ---------- */
let editTrip = null, editExp = null, pendingRc = undefined;   // pendingRc : undefined = inchangé, "" = retirer, sinon photo
function setEditUI(){
  $("tSubmit").textContent = t(editTrip ? "save_edit" : "add_trip"); $("tCancel").hidden = !editTrip; $("tCancel").textContent = t("cancel");
  $("eSubmit").textContent = t(editExp ? "save_edit" : "add_exp"); $("eCancel").hidden = !editExp; $("eCancel").textContent = t("cancel");
  $("tripForm").classList.toggle("editing", !!editTrip); $("expForm").classList.toggle("editing", !!editExp);
  $("tripH").textContent = t(editTrip ? "editing" : "trips_h"); $("expH").textContent = t(editExp ? "editing" : "exp_h");
}
async function renderRcPreview(){
  const box = $("rcPrev"), id = editExp; let url = null;
  if(typeof pendingRc === "string" && pendingRc) url = pendingRc;
  else if(pendingRc === undefined && id && RC.has(id)){ try{ url = await rcGet(id); }catch(e){} }
  $("bRc").textContent = t(url ? "rc_change" : "rc_add") + (isPro() ? "" : " · Pro");
  box.innerHTML = url ? '<img src="'+esc(url)+'" alt="'+esc(t("rc_l"))+'"><button class="del" type="button" id="bRcRm">'+esc(t("rc_rm"))+'</button>' : "";
}
function resetTripForm(){ editTrip = null; ["tFrom","tTo","tPurpose","tKm","tO1","tO2"].forEach(i=>$(i).value=""); $("tFav").checked=false; $("tDate").value = today(); setEditUI(); }
function resetExpForm(){ editExp = null; pendingRc = undefined; $("eAmt").value=""; $("eNote").value=""; $("eDate").value = today(); setEditUI(); renderRcPreview(); }
function startEditTrip(id){
  const x = S.trips.find(v=>v.id===id); if(!x) return;
  editTrip = id; $("tDate").value = x.date; document.querySelector('input[name=tType][value="'+x.type+'"]').checked = true;
  $("tFrom").value = x.from; $("tTo").value = x.to; $("tPurpose").value = x.purpose; $("tKm").value = x.km;
  $("tO1").value = x.o1==null?"":x.o1; $("tO2").value = x.o2==null?"":x.o2; if(x.o1!=null) $("tripForm").querySelector("details").open = true;
  $("tFav").checked = false; $("tripMsg").innerHTML = ""; setEditUI(); $("tripH").scrollIntoView({behavior:"smooth",block:"start"});
}
function startEditExp(id){
  const x = S.expenses.find(v=>v.id===id); if(!x) return;
  editExp = id; pendingRc = undefined; $("eDate").value = x.date; $("eCat").value = x.cat; $("eAmt").value = x.amount; $("eNote").value = x.note; $("eTax").checked = x.taxIncl;
  expHint(); $("expMsg").innerHTML = ""; setEditUI(); renderRcPreview(); $("expH").scrollIntoView({behavior:"smooth",block:"start"});
}

/* ---------- visionneuse de reçu ---------- */
async function openReceipt(id){
  let url = null; try{ url = await rcGet(id); }catch(e){} if(!url) return;
  const v = $("viewer"); v.querySelector("img").src = url; v.querySelector("button").textContent = t("rc_close"); v.hidden = false; v.querySelector("button").focus();
}
function closeReceipt(){ const v = $("viewer"); v.hidden = true; v.querySelector("img").removeAttribute("src"); }
function renderHero(){
  const y = new Date().getFullYear(); const c = calc(y);
  $("odoCap").textContent = t("odo_cap",{y});
  drawOdo(c.biz);
  $("odoSub").textContent = c.nBiz ? t("odo_sub",{n:c.nBiz,p:nPct(c.pct)}) : t("odo_sub_none");
}
function renderPro(){
  let st;
  if(!configured()) st = '<div class="msg ok">'+esc(t("launch"))+'</div>';
  else if(licenseActive() && S.license.kind==="trial") st = '<div class="msg ok">'+esc(t("lic_trial_on",{d:new Date(S.license.until).toLocaleDateString(loc(),{day:"numeric",month:"long",year:"numeric"})}))+' '+esc(t("lic_trial_keep"))+'</div>';
  else if(trialOver()) st = '<div class="msg warn">'+esc(t("lic_trial_over"))+'</div>';
  else if(licenseActive()) st = '<div class="msg ok">'+esc(t("pro_on"))+' <button class="del" type="button" id="licRm" style="display:inline;margin-left:8px">'+esc(t("lic_remove"))+'</button></div>';
  else st = '<div class="msg warn">'+esc(t("pro_off"))+'</div>';
  $("proState").innerHTML = st; $("proState").style.marginBottom = "14px";
  const onTrial = licenseActive() && S.license.kind==="trial";
  $("buyBox").innerHTML = configured() && (!licenseActive() || onTrial) ? '<a class="btn lane" style="display:inline-block;text-decoration:none" href="'+esc(CONFIG.gumroadUrl)+'" target="_blank" rel="noopener">'+esc(t("buy"))+'</a>' : (configured() ? "" : '<span class="badge">'+esc(S.lang==="fr"?"Bientôt":"Coming soon")+'</span>');
  $("licBox").style.display = configured() && (!licenseActive() || onTrial) ? "" : "none";
}
/* ---------- prix : dollars US (Gumroad) + équivalent canadien du jour ---------- */
const FX_KEY = "carnetkm.fx";
function fxCached(){ try{ const o = JSON.parse(localStorage.getItem(FX_KEY)||"null"); if(o && typeof o.rate==="number" && o.rate>1 && o.rate<2 && okDate(o.date)) return o; }catch(e){} return null; }
function renderPrice(){
  $("proPrice").textContent = S.lang==="fr" ? new Intl.NumberFormat("fr-CA",{minimumFractionDigits:2,maximumFractionDigits:2}).format(CONFIG.priceCad)+" $ CA" : "CA$"+CONFIG.priceCad.toFixed(2);
  $("proCad").textContent = t("plans_alt");
  $("proFxNote").textContent = t("fx_note");
}
async function refreshFx(){
  const fx = fxCached(); if(fx && Date.now() - (fx.at||0) < 6*36e5) return;
  try{ const r = await fetch(CONFIG.fxUrl,{cache:"no-store"}); if(!r.ok) return; const j = await r.json();
    const rate = j && j.rates && +j.rates.CAD; if(!(rate>1 && rate<2) || !okDate(j.date)) return;
    localStorage.setItem(FX_KEY, JSON.stringify({rate, date:j.date, at:Date.now()})); renderPrice();
  }catch(e){}
}
function renderAll(){ applyStrings(); setEditUI(); renderDay(); renderTrips(); renderExp(); renderSum(); renderHero(); renderPro(); expHint(); renderRcPreview(); renderCloud(); }
function flash(el, cls, text){ el.innerHTML = '<div class="msg '+cls+'">'+esc(text)+'</div>'; if(cls==="ok") setTimeout(()=>{ if(el.firstChild && el.firstChild.classList.contains("ok")) el.innerHTML=""; }, 3500); }
function expHint(){ const c = CATS[$("eCat").value]; $("eHint").textContent = c ? t(c.m==="p"?"hint_pro":"hint_full") : ""; }

/* ---------- actions ---------- */
function addTrip(ev){
  ev.preventDefault();
  const date = $("tDate").value, type = document.querySelector('input[name=tType]:checked').value;
  const from = $("tFrom").value.trim(), to = $("tTo").value.trim(), purpose = $("tPurpose").value.trim();
  const o1 = num($("tO1").value), o2 = num($("tO2").value); let km = num($("tKm").value);
  const m = $("tripMsg");
  if(!date) return flash(m,"err",t("err_date"));
  if(o1!=null && o2!=null){ if(o2<=o1) return flash(m,"err",t("err_odo")); if(km==null || km<=0) km = o2-o1; }
  if(km==null || km<=0) return flash(m,"err",t("err_km"));
  if(type==="b" && !to) return flash(m,"err",t("err_dest"));
  if(type==="b" && !purpose) return flash(m,"err",t("err_purpose"));
  const old = editTrip ? S.trips.find(x=>x.id===editTrip) : null;
  if(!isPro() && (!old || old.date.slice(0,7)!==date.slice(0,7))){
    if(monthCount(date.slice(0,7), old && old.id) >= CONFIG.freeTripsPerMonth) return flash(m,"warn",t("limit",{n:CONFIG.freeTripsPerMonth}));
  }
  km = round1(km);
  const rec = {id:old?old.id:uid(),date,type,from,to,purpose,km,o1:(o1!=null&&o2!=null)?o1:null,o2:(o1!=null&&o2!=null)?o2:null,u:Date.now()};
  if(old) S.trips[S.trips.indexOf(old)] = rec; else S.trips.push(rec);
  if($("tFav").checked && isPro() && !S.favs.some(f=>f.from===from&&f.to===to&&f.purpose===purpose&&f.km===km)) { S.favs.push({id:uid(),from,to,purpose,km,type}); S.mt = Date.now(); }
  save();
  resetTripForm();
  renderTrips(); renderSum(); renderHero(); flash(m,"ok",t(old?"trip_saved":"trip_added"));
}
async function addExp(ev){
  ev.preventDefault();
  const date = $("eDate").value, cat = $("eCat").value, amount = num($("eAmt").value), note = $("eNote").value.trim();
  const m = $("expMsg");
  if(!date) return flash(m,"err",t("err_date"));
  if(amount==null || amount<=0) return flash(m,"err",t("err_amt"));
  const old = editExp ? S.expenses.find(x=>x.id===editExp) : null;
  const rec = {id:old?old.id:uid(),date,cat,amount:Math.round(amount*100)/100,taxIncl:$("eTax").checked,note,u:Date.now()};
  if(old) S.expenses[S.expenses.indexOf(old)] = rec; else S.expenses.push(rec);
  save();
  const rc = pendingRc;
  try{ if(typeof rc==="string" && rc){ await rcPut(rec.id, rc); rcMark(rec.id, rc); } else if(rc==="" && RC.has(rec.id)){ await rcDel(rec.id); rcMark(rec.id, ""); } }catch(e){}
  cloudSoon();
  resetExpForm();
  renderExp(); renderSum(); flash(m,"ok",t(old?"exp_saved":"exp_added"));
}
function csvCell(v){ v = String(v==null?"":v); if(/^[=+\-@\t\r]/.test(v)) v = "'"+v; return '"'+v.replace(/"/g,'""')+'"'; }
function download(name, text, type){
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text],{type})); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function needPro(){ if(isPro()) return false; flash($("expMsg2"),"warn",t("pro_only")); return true; }
function csvTrips(){
  if(needPro()) return;
  const c = calc(year); const rows = [[t("c_date"),t("c_type"),t("c_from"),t("c_to"),t("c_purpose"),t("c_km"),t("c_o1"),t("c_o2")]];
  [...c.trips].sort((a,b)=>a.date.localeCompare(b.date)).forEach(x=>rows.push([x.date,x.type==="b"?t("type_b"):t("type_p"),x.from,x.to,x.purpose,x.km.toFixed(1),x.o1==null?"":x.o1,x.o2==null?"":x.o2]));
  download("carnetkm-trajets-"+year+".csv","﻿"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8");
}
function csvExp(){
  if(needPro()) return;
  const c = calc(year); const rows = [[t("c_date"),t("c_cat"),t("c_amt"),t("c_taxi"),t("c_note")]];
  [...c.exps].sort((a,b)=>a.date.localeCompare(b.date)).forEach(x=>rows.push([x.date,T[S.lang].cats[x.cat]||x.cat,x.amount.toFixed(2),x.taxIncl?t("yes"):t("no"),x.note]));
  download("carnetkm-depenses-"+year+".csv","﻿"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n"),"text/csv;charset=utf-8");
}
async function printLog(){
  if(needPro()) return;
  const c = calc(year), o = S.odo[year]||{};
  const trips = [...c.trips].sort((a,b)=>a.date.localeCompare(b.date));
  $("print").innerHTML = '<h1>'+esc(t("p_title"))+' '+year+'</h1><div class="meta">'+
    '<div><b>'+esc(t("p_name"))+' :</b> '+esc(S.settings.name||"—")+'</div><div><b>'+esc(t("p_veh"))+' :</b> '+esc(S.settings.vehicle||"—")+'</div>'+
    '<div><b>'+esc(t("p_o1"))+' :</b> '+esc(o.start!=null?o.start:"—")+'</div><div><b>'+esc(t("p_o2"))+' :</b> '+esc(o.end!=null?o.end:"—")+'</div>'+
    '<div><b>'+esc(t("s_biz"))+' :</b> '+nKm(c.biz)+' km</div><div><b>'+esc(c.hasOdo&&!c.odoBad&&c.odoTotal>0?t("s_tot"):t("s_tot_est"))+' :</b> '+nKm(c.total)+' km</div>'+
    '<div><b>'+esc(t("s_pct"))+' :</b> '+nPct(c.pct)+'</div></div>'+
    packPrint()+
    '<table><thead><tr><th>'+esc(t("c_date"))+'</th><th>'+esc(t("c_type"))+'</th><th>'+esc(t("c_from"))+'</th><th>'+esc(t("c_to"))+'</th><th>'+esc(t("c_purpose"))+'</th><th class="n">'+esc(t("c_o1"))+'</th><th class="n">'+esc(t("c_o2"))+'</th><th class="n">'+esc(t("c_km"))+'</th></tr></thead><tbody>'+
    trips.map(x=>'<tr><td>'+esc(x.date)+'</td><td>'+esc(x.type==="b"?t("type_b"):t("type_p"))+'</td><td>'+esc(x.from)+'</td><td>'+esc(x.to)+'</td><td>'+esc(x.purpose)+'</td><td class="n">'+esc(x.o1)+'</td><td class="n">'+esc(x.o2)+'</td><td class="n">'+nKm(x.km)+'</td></tr>').join("")+
    '</tbody></table><div class="foot">'+esc(t("p_gen",{d:new Date().toLocaleDateString(loc())}))+'</div>';
  // Reçus de l'année, un par bloc, après le registre.
  const withRc = [...c.exps].filter(x=>RC.has(x.id)).sort((a,b)=>a.date.localeCompare(b.date));
  if(withRc.length){
    let h = '<h2 class="rch">'+esc(t("p_rc"))+' '+year+'</h2>';
    for(const x of withRc){ let url = null; try{ url = await rcGet(x.id); }catch(e){}
      if(url && RC_RE.test(url)) h += '<figure class="rcp"><figcaption>'+esc(x.date+" · "+(T[S.lang].cats[x.cat]||x.cat)+" · "+nMoney(x.amount)+(x.note?" · "+x.note:""))+'</figcaption><img src="'+esc(url)+'" alt=""></figure>'; }
    $("print").insertAdjacentHTML("beforeend", h);
    await Promise.all([...$("print").querySelectorAll("img")].map(i=>i.decode().catch(()=>{})));
  }
  window.print();
}

/* ---------- licence (Gumroad) ---------- */
// Résultat : {ok:true} | {ok:false, reason:"bad"|"ended"} (refus explicite de Gumroad)
//          | {ok:false, transient:true} (réseau, HTTP 408/429/5xx, réponse non JSON ou illisible) : ne retire jamais Pro.
// Compteur « uses » (C3) : Gumroad compte les vérifications faites avec increment_uses_count=true, pas les appareils
// distincts, et n'applique aucun plafond lui-même. Le compteur n'est donc pas utilisé pour bloquer (aucun plafond fiable possible côté client).
async function verifyLicense(key, first, trial){
  const body = new URLSearchParams({product_id:trial?CONFIG.trialProductId:CONFIG.gumroadProductId, license_key:key, increment_uses_count:first?"true":"false"});
  let r;
  try{ r = await fetch("https://api.gumroad.com/v2/licenses/verify",{method:"POST",body,cache:"no-store"}); }
  catch(e){ return {ok:false, transient:true}; }
  if(r.status===408 || r.status===429 || r.status>=500) return {ok:false, transient:true};
  const j = await r.json().catch(()=>null);
  if(!j || typeof j!=="object" || typeof j.success!=="boolean") return {ok:false, transient:true};
  if(!j.success) return {ok:false, reason:"bad"};
  const p = j.purchase||{}; const past = d => d && new Date(d).getTime() <= Date.now();
  if(p.refunded || p.chargebacked || p.disputed) return {ok:false, reason:"ended"};
  if(past(p.subscription_ended_at) || past(p.subscription_cancelled_at) || past(p.subscription_failed_at)) return {ok:false, reason:"ended"};
  if(trial){   // la date de fin vient de la date d'achat enregistrée chez Gumroad, pas de l'appareil
    const bought = new Date(p.sale_timestamp || p.created_at).getTime();
    if(!isFinite(bought)) return {ok:false, transient:true};
    return {ok:true, until: bought + CONFIG.trialDays*864e5};
  }
  return {ok:true};
}
async function activate(){
  const key = $("licKey").value.trim(), m = $("licMsg");
  if(!key) return flash(m,"err",t("lic_empty"));
  flash(m,"warn",t("lic_checking")); $("bLic").disabled = true;
  try{
    let r = await verifyLicense(key, true), trial = false;
    if(!r.ok && !r.transient && r.reason==="bad" && CONFIG.trialProductId){ const r2 = await verifyLicense(key, true, true); if(r2.ok || r2.transient || r2.reason!=="bad"){ r = r2; trial = true; } }
    if(r.ok && trial && !(r.until > Date.now())){ S.license = {key:key.slice(0,100), ok:true, verifiedAt:Date.now(), kind:"trial", until:r.until}; save(); m.innerHTML = ""; renderAll(); }
    else if(r.ok){ S.license = {key:key.slice(0,100), ok:true, verifiedAt:Date.now(), kind:trial?"trial":"sub", until:trial?r.until:0}; save(); m.innerHTML = ""; renderAll(); if(!trial) flash($("proState"),"ok",t("lic_ok")); }
    else if(r.transient) flash(m,"err",t("lic_net"));
    else flash(m,"err",t(r.reason==="ended"?"lic_ended":"lic_bad"));
  }catch(e){ flash(m,"err",t("lic_net")); }
  $("bLic").disabled = false;
}
async function recheck(){
  const L = S.license; if(!configured() || !L || !L.key) return;
  // Une date invalide ou future force la revérification; sinon on attend le délai habituel.
  if(validStamp(L.verifiedAt) && Date.now() - L.verifiedAt < LIC_RECHECK) return;
  try{
    const r = await verifyLicense(L.key, false, L.kind==="trial");
    if(r.transient) return;                       // erreur passagère : on garde la dernière validation (la grâce de 14 jours s'applique)
    L.ok = r.ok; if(r.ok){ L.verifiedAt = Date.now(); if(L.kind==="trial") L.until = r.until; } save(); renderAll();
  }catch(e){}
}


/* ---------- sauvegarde automatique Google Drive (Pro) ----------
   Les données vont dans le dossier caché de l'application, dans le Google Drive du client (portée drive.appdata) :
   l'app ne voit pas ses autres fichiers, et aucune donnée ne passe par un serveur à nous.
   Fusion élément par élément (horodatage u + suppressions), pour que deux appareils ne s'écrasent jamais. */
const GSCOPE = "https://www.googleapis.com/auth/drive.appdata", GAPI = "https://www.googleapis.com", DATA_FILE = "carnetkm.json";
const CK = "carnetkm.cloud", TK = "carnetkm.gtok", RCM = "carnetkm.rcm";
let cloud = {on:false, last:0, err:""}; try{ const o = JSON.parse(localStorage.getItem(CK)||"null"); if(o && typeof o==="object") cloud = {on:o.on===true, last:stamp(o.last), err:""}; }catch(e){}
const cloudSave = () => { try{ localStorage.setItem(CK, JSON.stringify({on:cloud.on, last:cloud.last})); }catch(e){} };
function tokGet(){ try{ const o = JSON.parse(localStorage.getItem(TK)||"null"); if(o && typeof o.t==="string" && o.exp > Date.now()+60e3) return o.t; }catch(e){} return null; }
function tokSet(t, sec){ try{ if(t) localStorage.setItem(TK, JSON.stringify({t, exp:Date.now()+Math.max(60, +sec||3000)*1000})); else localStorage.removeItem(TK); }catch(e){} }
const cloudReady = () => !!CONFIG.googleClientId && isPro();

/* photos : empreinte + heure de la dernière modification sur cet appareil ("" = photo retirée) */
function rcMeta(){ try{ const o = JSON.parse(localStorage.getItem(RCM)||"{}"); return (o && typeof o==="object") ? o : {}; }catch(e){ return {}; } }
function rcMetaSave(m){ try{ localStorage.setItem(RCM, JSON.stringify(m)); }catch(e){} }
function rcMetaReset(){ rcMetaSave({}); }
function hash(sv){ let h = 5381; for(let i=0;i<sv.length;i+=7) h = ((h<<5)+h + sv.charCodeAt(i))|0; return (h>>>0).toString(36)+"-"+sv.length.toString(36); }
function rcMark(id, url, t){ const m = rcMeta(); m[id] = {h: url ? hash(url) : "", t: t || Date.now()}; rcMetaSave(m); }

/* fusion pure (testable) */
function mergeStates(L, R){
  const out = JSON.parse(JSON.stringify(L)), del = {...(R.del||{})};
  for(const k in (L.del||{})) del[k] = Math.max(del[k]||0, L.del[k]);
  const mergeList = (a, b) => { const m = new Map(); a.forEach(x=>m.set(x.id, x)); b.forEach(x=>{ const c = m.get(x.id); if(!c || (x.u||0) > (c.u||0)) m.set(x.id, x); });
    return [...m.values()].filter(x => !(del[x.id] >= (x.u||0) && del[x.id])); };
  out.trips = mergeList(L.trips||[], R.trips||[]); out.expenses = mergeList(L.expenses||[], R.expenses||[]); out.del = del;
  if((R.mt||0) > (L.mt||0)){ out.settings = R.settings; out.odo = R.odo; out.favs = R.favs; out.mt = R.mt; }
  return out;
}

/* Google Identity Services, chargé seulement quand on en a besoin */
let gisP = null, tokenClient = null, tokWait = null;
function loadGis(){
  if(!gisP) gisP = new Promise((res, rej)=>{ const sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.async = true;
    sc.onload = ()=> res(); sc.onerror = ()=>{ gisP = null; rej(new Error("gis")); }; document.head.appendChild(sc); });
  return gisP;
}
async function askToken(consent){
  await loadGis();
  if(!tokenClient) tokenClient = google.accounts.oauth2.initTokenClient({client_id:CONFIG.googleClientId, scope:GSCOPE,
    callback: r => { const w = tokWait; tokWait = null; if(!w) return; if(r && r.access_token && google.accounts.oauth2.hasGrantedAllScopes(r, GSCOPE)){ tokSet(r.access_token, r.expires_in); w.res(r.access_token); } else w.rej(new Error("denied")); },
    error_callback: e => { const w = tokWait; tokWait = null; if(w) w.rej(new Error((e && e.type) || "popup")); }});
  return new Promise((res, rej)=>{ tokWait = {res, rej}; tokenClient.requestAccessToken({prompt: consent ? "consent" : ""}); });
}
async function gfetch(path, opt){
  const tk = tokGet(); if(!tk){ const e = new Error("auth"); e.auth = true; throw e; }
  const r = await fetch(GAPI+path, {...(opt||{}), headers:{...((opt||{}).headers||{}), Authorization:"Bearer "+tk}, cache:"no-store"});
  if(r.status===401){ tokSet(null); const e = new Error("auth"); e.auth = true; throw e; }
  if(!r.ok) throw new Error("http "+r.status);
  return r;
}
function multipart(meta, body, type){
  const b = "ckm"+Math.random().toString(36).slice(2);
  return {headers:{"Content-Type":"multipart/related; boundary="+b},
    body:"--"+b+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+JSON.stringify(meta)+"\r\n--"+b+"\r\nContent-Type: "+type+"\r\n\r\n"+body+"\r\n--"+b+"--"};
}
async function gPut(fileId, name, body, type, props){
  const meta = fileId ? {appProperties:props||{}} : {name, parents:["appDataFolder"], appProperties:props||{}};
  const mp = multipart(meta, body, type);
  return gfetch("/upload/drive/v3/files"+(fileId?"/"+fileId:"")+"?uploadType=multipart&fields=id", {method:fileId?"PATCH":"POST", headers:mp.headers, body:mp.body});
}
async function gList(){
  let files = [], pt = "";
  do{ const r = await gfetch("/drive/v3/files?spaces=appDataFolder&pageSize=1000&fields=nextPageToken,files(id,name,appProperties)"+(pt?"&pageToken="+encodeURIComponent(pt):""));
    const j = await r.json(); files = files.concat(j.files||[]); pt = j.nextPageToken||""; }while(pt);
  return files;
}

let syncing = null, syncTimer = null;
function cloudSoon(){ if(!cloud.on || !cloudReady() || !tokGet()) return; clearTimeout(syncTimer); syncTimer = setTimeout(()=>cloudSync(), 2500); }
async function cloudSync(){
  if(syncing) return syncing;
  syncing = (async ()=>{
    clearTimeout(syncTimer); cloud.err = ""; renderCloud("busy");
    try{
      const files = await gList(), data = files.find(f=>f.name===DATA_FILE);
      let merged = JSON.parse(JSON.stringify(S));
      if(data){
        const r = await gfetch("/drive/v3/files/"+data.id+"?alt=media"); const o = await r.json().catch(()=>null);
        if(o && o.app==="carnetkm"){ const R = sanitizeState(o, false); merged = mergeStates(S, R); }
      }
      // on garde la licence, la langue et la journée en cours de cet appareil
      merged.license = S.license; merged.lang = S.lang; merged.day = S.day; merged.dayPrefs = S.dayPrefs;
      const before = JSON.stringify(syncState()); S = sanitizeState(merged, false); S.license = merged.license; S.lang = merged.lang || S.lang;
      try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){}
      await gPut(data && data.id, DATA_FILE, JSON.stringify(syncState()), "application/json", {v:"1"});
      // photos des reçus
      const live = new Set(S.expenses.map(x=>x.id)), meta = rcMeta(), remote = new Map();
      files.filter(f=>/^rc-[a-z0-9]{1,24}$/.test(f.name)).forEach(f=>remote.set(f.name.slice(3), f));
      let changed = JSON.stringify(syncState()) !== before;
      for(const id of live){
        const f = remote.get(id), m = meta[id], rh = f && f.appProperties ? f.appProperties.h||"" : null, rt = f && f.appProperties ? +f.appProperties.t||0 : 0;
        const localHas = RC.has(id);
        if(localHas && (!m || m.h==="")){ const u = await rcGet(id); if(u){ rcMark(id, u, (m && m.t) || 1); } }
        const lm = rcMeta()[id];
        if(f && lm && lm.t > rt && lm.h !== rh){                               // cet appareil a la version la plus récente
          if(lm.h){ const u = await rcGet(id); if(u) await gPut(f.id, "rc-"+id, u, "text/plain", {h:lm.h, t:String(lm.t)}); }
          else await gfetch("/drive/v3/files/"+f.id, {method:"DELETE"});
        } else if(f && (!lm || rt > lm.t) && rh !== (lm ? lm.h : null)){      // Drive a la version la plus récente
          const r = await gfetch("/drive/v3/files/"+f.id+"?alt=media"); const u = await r.text();
          if(RC_RE.test(u) && u.length < RC_MAX){ await rcPut(id, u); rcMark(id, u, rt); changed = true; }
        } else if(!f && lm && lm.h){                                             // pas encore sur Drive
          const u = await rcGet(id); if(u) await gPut(null, "rc-"+id, u, "text/plain", {h:lm.h, t:String(lm.t)});
        }
      }
      for(const [id, f] of remote){ if(!live.has(id) && S.del[id]) await gfetch("/drive/v3/files/"+f.id, {method:"DELETE"}).catch(()=>{}); }
      cloud.last = Date.now(); cloudSave();
      if(changed){ editTrip = null; editExp = null; pendingRc = undefined; renderAll(); }
      renderCloud();
    }catch(e){ cloud.err = e.auth ? "auth" : "net"; renderCloud(); }
    finally{ syncing = null; }
  })();
  return syncing;
}
async function cloudConnect(){
  try{ await askToken(!cloud.on); cloud.on = true; cloudSave(); await cloudSync(); }
  catch(e){ cloud.err = "denied"; renderCloud(); }
}
function cloudOff(){
  const tk = tokGet(); tokSet(null); cloud = {on:false, last:0, err:""}; cloudSave();
  try{ if(tk && window.google && google.accounts) google.accounts.oauth2.revoke(tk, ()=>{}); }catch(e){}
  renderCloud();
}
function renderCloud(state){
  const box = $("cloudBox"), pill = $("cloudPill"); if(!box) return;
  const hm = cloud.last ? new Date(cloud.last).toLocaleString(loc(),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}) : "";
  let h = '<h3>'+esc(t("cl_h"))+(isPro()?'':' <span class="badge">Pro</span>')+'</h3><p class="muted small" style="margin:0 0 10px">'+esc(t("cl_p"))+'</p>', p = "";
  if(!CONFIG.googleClientId){ h += '<span class="badge">'+esc(S.lang==="fr"?"Bientôt":"Coming soon")+'</span>'; }
  else if(!isPro()){ h += '<div class="msg warn">'+esc(t("cl_pro"))+'</div>'; }
  else if(!cloud.on){ h += '<button class="btn" type="button" id="bCloudOn">'+esc(t("cl_on"))+'</button>'; }
  else{
    const paused = !tokGet();
    if(state==="busy"){ h += '<div class="msg ok">'+esc(t("cl_busy"))+'</div>'; p = t("cl_pill_busy"); }
    else if(cloud.err==="net"){ h += '<div class="msg err">'+esc(t("cl_net"))+'</div>'; p = t("cl_pill_err"); }
    else if(paused || cloud.err==="auth"){ h += '<div class="msg warn">'+esc(t("cl_paused"))+'</div>'; p = t("cl_pill_paused"); }
    else { h += '<div class="msg ok">'+esc(cloud.last ? t("cl_ok",{d:hm}) : t("cl_busy"))+'</div>'; p = t("cl_pill_ok"); }
    h += '<div class="row" style="margin-top:10px">'+(paused||cloud.err ? '<button class="btn" type="button" id="bCloudNow">'+esc(t(paused||cloud.err==="auth"?"cl_resume":"cl_now"))+'</button>' : '<button class="btn alt" type="button" id="bCloudNow">'+esc(t("cl_now"))+'</button>')+
      '<button class="del" type="button" id="bCloudOff" style="display:inline;margin:0">'+esc(t("cl_off"))+'</button></div>';
  }
  if(cloud.err==="denied" && !cloud.on) h += '<div class="msg err">'+esc(t("cl_denied"))+'</div>';
  box.innerHTML = h;
  pill.hidden = !p; pill.textContent = p; pill.className = "cpill"+(p===t("cl_pill_ok")?" ok":(p===t("cl_pill_busy")?"":" warn"));
}

/* ---------- wiring ---------- */
function showTab(k){
  document.querySelectorAll(".tabs button").forEach(x=>x.setAttribute("aria-selected", x.dataset.tab===k ? "true":"false"));
  ["trips","exp","sum","pro"].forEach(v=>{ $("p-"+v).hidden = v!==k; });
  if(k==="pro") $("t-pro").scrollIntoView({block:"start"});
}
function init(){
  load();
  $("tDate").value = today(); $("eDate").value = today();
  renderAll(); $("eTax").checked = !!CATS[$("eCat").value].tax;
  $("tripForm").addEventListener("submit", addTrip);
  $("expForm").addEventListener("submit", addExp);
  $("eCat").addEventListener("change", ()=>{ $("eTax").checked = !!CATS[$("eCat").value].tax; expHint(); });
  $("langBtn").addEventListener("click", ()=>{ S.lang = S.lang==="fr"?"en":"fr"; save(); renderAll(); });
  document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click", ()=> showTab(b.dataset.tab)));
  document.addEventListener("click", ev=>{
    const el = ev.target.closest("[data-del-trip],[data-del-exp],[data-fav],#licRm,[data-edit-trip],[data-edit-exp],[data-dup-trip],[data-dup-exp],[data-rc],#bRcRm,#bDayStart,#bDayEnd,#bDayCancel,#bTxPro,#bCloudGo"); if(!el) return;
    if(el.id==="bTxPro" || el.id==="bCloudGo") return showTab("pro");
    if(el.dataset.editTrip) return startEditTrip(el.dataset.editTrip);
    if(el.dataset.editExp) return startEditExp(el.dataset.editExp);
    if(el.dataset.rc) return openReceipt(el.dataset.rc);
    if(el.id==="bRcRm"){ pendingRc = ""; return renderRcPreview(); }
    if(el.id==="bDayStart") return dayStart();
    if(el.id==="bDayEnd") return dayEnd();
    if(el.id==="bDayCancel"){ S.day = null; save(); return renderDay(); }
    if(el.dataset.dupTrip){ const x = S.trips.find(v=>v.id===el.dataset.dupTrip); if(!x) return; const d = today();
      if(!isPro() && monthCount(d.slice(0,7)) >= CONFIG.freeTripsPerMonth) return flash($("tripMsg"),"warn",t("limit",{n:CONFIG.freeTripsPerMonth}));
      S.trips.push({...x, id:uid(), date:d, u:Date.now()}); save(); renderTrips(); renderSum(); renderHero(); flash($("tripMsg"),"ok",t("trip_dup")); $("tripMsg").scrollIntoView({block:"nearest"}); return; }
    if(el.dataset.dupExp){ const x = S.expenses.find(v=>v.id===el.dataset.dupExp); if(!x) return;
      S.expenses.push({...x, id:uid(), date:today(), u:Date.now()}); save(); renderExp(); renderSum(); flash($("expMsg"),"ok",t("exp_dup")); $("expMsg").scrollIntoView({block:"nearest"}); return; }
    if((el.dataset.delTrip||el.dataset.delExp) && !el.dataset.armed){ el.dataset.armed="1"; el.textContent=t("del_sure"); el.style.color="var(--alert)"; el.style.fontWeight="600";
      setTimeout(()=>{ if(el.isConnected){ delete el.dataset.armed; el.textContent=t("del"); el.style.color=""; el.style.fontWeight=""; } }, 4000); return; }
    if(el.dataset.delTrip){ const id = el.dataset.delTrip; S.trips = S.trips.filter(x=>x.id!==id); tomb(id); if(editTrip===id) resetTripForm(); save(); renderTrips(); renderSum(); renderHero(); }
    else if(el.dataset.delExp){ const id = el.dataset.delExp; S.expenses = S.expenses.filter(x=>x.id!==id); tomb(id); if(editExp===id) resetExpForm(); save();
      if(RC.has(id)) rcDel(id).catch(()=>{}).then(()=>renderExp()); renderExp(); renderSum(); }
    else if(el.dataset.fav){ const f = S.favs.find(x=>x.id===el.dataset.fav); if(f){ $("tFrom").value=f.from; $("tTo").value=f.to; $("tPurpose").value=f.purpose; $("tKm").value=f.km; $("tKm").focus(); } }
    else if(el.id==="licRm"){ S.license = null; save(); renderAll(); }
  });
  $("sYear").addEventListener("change", ()=>{ year = +$("sYear").value; renderSum(); });
  const odoIn = ()=>{ const a = num($("sO1").value), b = num($("sO2").value); S.odo[year] = {start:a, end:b}; saveMeta(); renderSum(); renderHero(); };
  $("sO1").addEventListener("input", odoIn); $("sO2").addEventListener("input", odoIn);
  $("sName").addEventListener("input", ()=>{ S.settings.name = $("sName").value.trim(); saveMeta(); });
  $("sVeh").addEventListener("input", ()=>{ S.settings.vehicle = $("sVeh").value.trim(); saveMeta(); });
  $("sProv").addEventListener("change", ()=>{ S.settings.prov = $("sProv").value; saveMeta(); renderSum(); });
  $("sReg").addEventListener("change", ()=>{ S.settings.registered = $("sReg").checked; saveMeta(); renderSum(); });
  $("bPrint").addEventListener("click", printLog); $("bCsvT").addEventListener("click", csvTrips); $("bCsvE").addEventListener("click", csvExp);
  $("bLic").addEventListener("click", activate);
  $("tCancel").addEventListener("click", ()=>{ resetTripForm(); $("tripMsg").innerHTML=""; });
  $("eCancel").addEventListener("click", ()=>{ resetExpForm(); $("expMsg").innerHTML=""; });
  $("bRc").addEventListener("click", ()=>{ if(!isPro()) return flash($("expMsg"),"warn",t("rc_pro")); $("fRc").click(); });
  $("fRc").addEventListener("change", async ev=>{
    const f = ev.target.files[0]; ev.target.value = ""; if(!f) return;
    flash($("expMsg"),"warn",t("rc_busy"));
    try{ const u = await shrink(f); if(!RC_RE.test(u) || u.length >= RC_MAX) throw 0; pendingRc = u; $("expMsg").innerHTML = ""; renderRcPreview(); }
    catch(e){ flash($("expMsg"),"err",t("rc_bad")); }
  });
  $("viewer").addEventListener("click", ev=>{ if(ev.target.id==="viewer" || ev.target.tagName==="BUTTON") closeReceipt(); });
  document.addEventListener("keydown", ev=>{ if(ev.key==="Escape" && !$("viewer").hidden) closeReceipt(); });
  $("bBackup").addEventListener("click", async ()=>{
    const o = exportState(); o.receipts = {};
    for(const id of RC){ if(!S.expenses.some(x=>x.id===id)) continue; try{ const u = await rcGet(id); if(u) o.receipts[id] = u; }catch(e){} }
    download("carnetkm-sauvegarde-"+today()+".json", JSON.stringify(o), "application/json");
  });
  $("bRestore").addEventListener("click", ()=> $("fRestore").click());
  $("fRestore").addEventListener("change", ev=>{
    const f = ev.target.files[0]; if(!f) return; const rd = new FileReader();
    rd.onload = ()=>{ try{ const o = JSON.parse(rd.result);
        if(!o || o.app!=="carnetkm" || !Array.isArray(o.trips) || !Array.isArray(o.expenses)) throw 0;
        const clean = sanitizeState(o, false);   // C1 : identifiants validés/régénérés, champs bornés
        // Photos : seulement des JPEG en base64, d'une taille raisonnable, rattachées à une dépense conservée telle quelle.
        const keepIds = new Set(clean.expenses.map(x=>x.id)), srcIds = new Set((o.expenses||[]).map(x=>x && x.id));
        const rcs = {}; if(o.receipts && typeof o.receipts==="object") for(const k in o.receipts){ const u = o.receipts[k];
          if(keepIds.has(k) && srcIds.has(k) && typeof u==="string" && u.length < RC_MAX && RC_RE.test(u)) rcs[k] = u; }
        const box = $("bkMsg");
        box.innerHTML = '<div class="msg warn">'+esc(t("bk_confirm"))+' <span class="muted">('+clean.trips.length+' / '+clean.expenses.length+')</span><div class="row" style="margin-top:8px"><button class="btn" type="button" id="bkYes">'+esc(t("bk_yes"))+'</button><button class="btn alt" type="button" id="bkNo">'+esc(t("bk_no"))+'</button></div></div>';
        $("bkYes").onclick = async ()=>{ clean.license = S.license; const now = Date.now();
          // Une restauration remplace tout : les éléments absents de la sauvegarde sont marqués supprimés pour les autres appareils.
          S.trips.concat(S.expenses).forEach(x=>{ if(!clean.trips.some(y=>y.id===x.id) && !clean.expenses.some(y=>y.id===x.id)) clean.del[x.id] = now; });
          clean.trips.concat(clean.expenses).forEach(x=>{ x.u = now; delete clean.del[x.id]; }); clean.mt = now; S = clean; save();
          try{ await idb("readwrite", st => st.clear()); RC.clear(); rcMetaReset(); for(const k in rcs){ await rcPut(k, rcs[k]); rcMark(k, rcs[k]); } }catch(e){}
          editTrip = null; editExp = null; pendingRc = undefined; renderAll(); flash(box,"ok",t("bk_ok")); };
        $("bkNo").onclick = ()=>{ box.innerHTML=""; };
      }catch(e){ flash($("bkMsg"),"err",t("bk_bad")); } ev.target.value=""; };
    rd.readAsText(f);
  });
  document.addEventListener("click", ev=>{ const el = ev.target.closest("#bCloudOn,#bCloudNow,#bCloudOff,#cloudPill"); if(!el) return;
    if(el.id==="bCloudOn") return cloudConnect();
    if(el.id==="bCloudOff") return cloudOff();
    if(el.id==="cloudPill"){ if(tokGet() && !cloud.err) return showTab("pro"); }
    if(tokGet()) return cloudSync(); return cloudConnect();
  });
  document.addEventListener("visibilitychange", ()=>{ if(document.visibilityState==="visible" && cloud.on && cloudReady() && tokGet()) cloudSync(); });
  if(cloud.on && cloudReady() && tokGet()) cloudSync();
  recheck();
  rcLoadKeys().then(()=>{ renderExp(); });
  if("serviceWorker" in navigator && location.protocol==="https:") navigator.serviceWorker.register("sw.js").catch(()=>{});
}
init();
