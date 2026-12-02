/* ==========================================
   TheirRate — India location + reference data
   ========================================== */

// ---- States (28) ----
const INDIA_STATE_NAMES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

// ---- Union Territories (8) ----
const INDIA_UT_NAMES = [
  "Andaman & Nicobar Islands", "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu", "Delhi",
  "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

// ---- Districts by State / UT ----
const INDIA_DISTRICTS = {
  "Andhra Pradesh": [
    "Alluri Sitharama Raju","Anakapalli","Ananthapuramu","Annamayya","Bapatla",
    "Chittoor","East Godavari","Eluru","Guntur","Kakinada",
    "Konaseema (Dr. B.R. Ambedkar)","Krishna","Kurnool","Manyam (Parvathipuram)",
    "Nandyal","NTR","Palnadu","Prakasam","Sri Potti Sriramulu Nellore",
    "Sri Sathya Sai","Srikakulam","Tirupati","Visakhapatnam","Vizianagaram",
    "West Godavari","YSR Kadapa"
  ],
  "Arunachal Pradesh": [
    "Anjaw","Capital Complex (Itanagar)","Changlang","Dibang Valley",
    "East Kameng","East Siang","Kamle","Kra Daadi","Kurung Kumey","Lepa Rada",
    "Lohit","Longding","Lower Dibang Valley","Lower Siang","Lower Subansiri",
    "Namsai","Pakke Kessang","Papum Pare","Shi Yomi","Siang","Tirap",
    "Upper Dibang Valley","Upper Siang","Upper Subansiri","West Kameng","West Siang"
  ],
  "Assam": [
    "Bajali","Baksa","Barpeta","Biswanath","Bongaigaon","Cachar","Charaideo",
    "Chirang","Darrang","Dhemaji","Dhubri","Dibrugarh","Dima Hasao","Goalpara",
    "Golaghat","Hailakandi","Hojai","Jorhat","Kamrup","Kamrup Metropolitan",
    "Karbi Anglong","Karimganj","Kokrajhar","Lakhimpur","Majuli","Morigaon",
    "Nagaon","Nalbari","Sivasagar","Sonitpur","South Salmara-Mankachar",
    "Tamulpur","Tinsukia","Udalguri","West Karbi Anglong"
  ],
  "Bihar": [
    "Araria","Arwal","Aurangabad","Banka","Begusarai","Bhagalpur","Bhojpur",
    "Buxar","Darbhanga","East Champaran","Gaya","Gopalganj","Jamui","Jehanabad",
    "Kaimur","Katihar","Khagaria","Kishanganj","Lakhisarai","Madhepura",
    "Madhubani","Munger","Muzaffarpur","Nalanda","Nawada","Patna","Purnia",
    "Rohtas","Saharsa","Samastipur","Saran","Sheikhpura","Sheohar","Sitamarhi",
    "Siwan","Supaul","Vaishali","West Champaran"
  ],
  "Chhattisgarh": [
    "Balod","Baloda Bazar","Balrampur","Bastar","Bemetara","Bijapur","Bilaspur",
    "Dantewada","Dhamtari","Durg","Gariaband","Gaurela-Pendra-Marwahi",
    "Janjgir-Champa","Jashpur","Kabirdham","Kanker",
    "Khairagarh-Chhuikhadan-Gandai","Kondagaon","Korba","Koriya","Mahasamund",
    "Manendragarh-Chirmiri-Bharatpur","Mohla-Manpur-Ambagarh Chowki","Mungeli",
    "Narayanpur","Raigarh","Raipur","Rajnandgaon","Sakti",
    "Sarangarh-Bilaigarh","Sukma","Surajpur","Surguja"
  ],
  "Goa": ["North Goa","South Goa"],
  "Gujarat": [
    "Ahmedabad","Amreli","Anand","Aravalli","Banaskantha","Bharuch","Bhavnagar",
    "Botad","Chhota Udaipur","Dahod","Dang","Devbhoomi Dwarka","Gandhinagar",
    "Gir Somnath","Jamnagar","Junagadh","Kheda","Kutch","Mahisagar","Mehsana",
    "Morbi","Narmada","Navsari","Panchmahal","Patan","Porbandar","Rajkot",
    "Sabarkantha","Surat","Surendranagar","Tapi","Vadodara","Valsad"
  ],
  "Haryana": [
    "Ambala","Bhiwani","Charkhi Dadri","Faridabad","Fatehabad","Gurugram",
    "Hisar","Jhajjar","Jind","Kaithal","Karnal","Kurukshetra","Mahendragarh",
    "Nuh","Palwal","Panchkula","Panipat","Rewari","Rohtak","Sirsa","Sonipat",
    "Yamunanagar"
  ],
  "Himachal Pradesh": [
    "Bilaspur","Chamba","Hamirpur","Kangra","Kinnaur","Kullu","Lahaul & Spiti",
    "Mandi","Shimla","Sirmaur","Solan","Una"
  ],
  "Jharkhand": [
    "Bokaro","Chatra","Deoghar","Dhanbad","Dumka","East Singhbhum","Garhwa",
    "Giridih","Godda","Gumla","Hazaribagh","Jamtara","Khunti","Koderma",
    "Latehar","Lohardaga","Pakur","Palamu","Ramgarh","Ranchi","Sahebganj",
    "Seraikela Kharsawan","Simdega","West Singhbhum"
  ],
  "Karnataka": [
    "Bagalkote","Ballari","Belagavi","Bengaluru Rural","Bengaluru Urban","Bidar",
    "Chamarajanagara","Chikkaballapura","Chikkamagaluru","Chitradurga",
    "Dakshina Kannada","Davanagere","Dharwad","Gadag","Hassan","Haveri",
    "Kalaburagi","Kodagu","Kolar","Koppal","Mandya","Mysuru","Raichur",
    "Ramanagara","Shivamogga","Tumakuru","Udupi","Uttara Kannada","Vijayapura",
    "Vijayanagara","Yadgir"
  ],
  "Kerala": [
    "Alappuzha","Ernakulam","Idukki","Kannur","Kasaragod","Kollam","Kottayam",
    "Kozhikode","Malappuram","Palakkad","Pathanamthitta","Thiruvananthapuram",
    "Thrissur","Wayanad"
  ],
  "Madhya Pradesh": [
    "Agar Malwa","Alirajpur","Anuppur","Ashoknagar","Balaghat","Barwani",
    "Betul","Bhind","Bhopal","Burhanpur","Chhatarpur","Chhindwara","Damoh",
    "Datia","Dewas","Dhar","Dindori","Guna","Gwalior","Harda",
    "Hoshangabad (Narmadapuram)","Indore","Jabalpur","Jhabua","Katni","Khandwa",
    "Khargone","Maihar","Mandla","Mandsaur","Morena","Mauganj","Narsinghpur",
    "Neemuch","Niwari","Pandhurna","Panna","Raisen","Rajgarh","Ratlam","Rewa",
    "Sagar","Satna","Sehore","Seoni","Shahdol","Shajapur","Sheopur","Shivpuri",
    "Sidhi","Singrauli","Tikamgarh","Ujjain","Umaria","Vidisha"
  ],
  "Maharashtra": [
    "Ahmednagar","Akola","Amravati","Aurangabad (Chhatrapati Sambhajinagar)",
    "Beed","Bhandara","Buldhana","Chandrapur","Dhule","Gadchiroli","Gondia",
    "Hingoli","Jalgaon","Jalna","Kolhapur","Latur","Mumbai City",
    "Mumbai Suburban","Nagpur","Nanded","Nandurbar","Nashik",
    "Osmanabad (Dharashiv)","Palghar","Parbhani","Pune","Raigad","Ratnagiri",
    "Sangli","Satara","Sindhudurg","Solapur","Thane","Wardha","Washim",
    "Yavatmal"
  ],
  "Manipur": [
    "Bishnupur","Chandel","Churachandpur","Imphal East","Imphal West","Jiribam",
    "Kakching","Kamjong","Kangpokpi","Noney","Pherzawl","Senapati","Tamenglong",
    "Tengnoupal","Thoubal","Ukhrul"
  ],
  "Meghalaya": [
    "East Garo Hills","East Jaintia Hills","East Khasi Hills",
    "Eastern West Khasi Hills","North Garo Hills","Ri Bhoi","South Garo Hills",
    "South West Garo Hills","South West Khasi Hills","West Garo Hills",
    "West Jaintia Hills","West Khasi Hills"
  ],
  "Mizoram": [
    "Aizawl","Champhai","Hnahthial","Khawzawl","Kolasib","Lawngtlai","Lunglei",
    "Mamit","Saitual","Serchhip","Siaha"
  ],
  "Nagaland": [
    "Chumoukedima","Dimapur","Kiphire","Kohima","Longleng","Mokokchung","Mon",
    "Niuland","Noklak","Peren","Phek","Shamator","Tseminyu","Tuensang","Wokha",
    "Zunheboto"
  ],
  "Odisha": [
    "Angul","Balangir","Balasore","Bargarh","Bhadrak","Boudh","Cuttack",
    "Deogarh","Dhenkanal","Gajapati","Ganjam","Jagatsinghpur","Jajpur",
    "Jharsuguda","Kalahandi","Kandhamal","Kendrapara","Kendujhar","Khordha",
    "Koraput","Malkangiri","Mayurbhanj","Nabarangpur","Nayagarh","Nuapada",
    "Puri","Rayagada","Sambalpur","Subarnapur","Sundergarh"
  ],
  "Punjab": [
    "Amritsar","Barnala","Bathinda","Faridkot","Fatehgarh Sahib","Fazilka",
    "Ferozepur","Gurdaspur","Hoshiarpur","Jalandhar","Kapurthala","Ludhiana",
    "Malerkotla","Mansa","Moga","Mohali (SAS Nagar)","Muktsar (Sri Muktsar Sahib)",
    "Nawanshahr (Shahid Bhagat Singh Nagar)","Pathankot","Patiala","Rupnagar",
    "Sangrur","Tarn Taran"
  ],
  "Rajasthan": [
    "Ajmer","Alwar","Banswara","Baran","Barmer","Bharatpur","Bhilwara","Bikaner",
    "Bundi","Chittorgarh","Churu","Dausa","Dholpur","Dungarpur","Hanumangarh",
    "Jaipur","Jaisalmer","Jalore","Jhalawar","Jhunjhunu","Jodhpur","Karauli",
    "Kota","Nagaur","Pali","Pratapgarh","Rajsamand","Sawai Madhopur","Sikar",
    "Sirohi","Sri Ganganagar","Tonk","Udaipur"
  ],
  "Sikkim": [
    "East Sikkim","Gyalshing (West Sikkim)","Namchi (South Sikkim)",
    "Pakyong (Southeast Sikkim)","Soreng (Southwest Sikkim)","North Sikkim"
  ],
  "Tamil Nadu": [
    "Ariyalur","Chengalpattu","Chennai","Coimbatore","Cuddalore","Dharmapuri",
    "Dindigul","Erode","Kallakurichi","Kancheepuram","Kanyakumari","Karur",
    "Krishnagiri","Madurai","Mayiladuthurai","Nagapattinam","Namakkal",
    "Nilgiris","Perambalur","Pudukkottai","Ramanathapuram","Ranipet","Salem",
    "Sivaganga","Tenkasi","Thanjavur","Theni","Thoothukudi","Tiruchirappalli",
    "Tirunelveli","Tirupattur","Tiruppur","Tiruvallur","Tiruvannamalai",
    "Tiruvarur","Vellore","Villupuram","Virudhunagar"
  ],
  "Telangana": [
    "Adilabad","Bhadradri Kothagudem","Hanumakonda","Hyderabad","Jagtial",
    "Jangaon","Jayashankar Bhupalpally","Jogulamba Gadwal","Kamareddy",
    "Karimnagar","Khammam","Komaram Bheem Asifabad","Mahabubabad","Mahbubnagar",
    "Mancherial","Medak","Medchal-Malkajgiri","Mulugu","Nagarkurnool","Nalgonda",
    "Narayanpet","Nirmal","Nizamabad","Peddapalli","Rajanna Sircilla",
    "Rangareddy","Sangareddy","Siddipet","Suryapet","Vikarabad","Wanaparthy",
    "Warangal","Yadadri Bhuvanagiri"
  ],
  "Tripura": [
    "Dhalai","Gomati","Khowai","North Tripura","Sepahijala","South Tripura",
    "Unakoti","West Tripura"
  ],
  "Uttar Pradesh": [
    "Agra","Aligarh","Ambedkar Nagar","Amethi","Amroha","Auraiya","Ayodhya",
    "Azamgarh","Baghpat","Bahraich","Ballia","Balrampur","Banda","Barabanki",
    "Bareilly","Basti","Bhadohi","Bijnor","Budaun","Bulandshahr","Chandauli",
    "Chitrakoot","Deoria","Etah","Etawah","Farrukhabad","Fatehpur","Firozabad",
    "Gautam Buddha Nagar","Ghaziabad","Ghazipur","Gonda","Gorakhpur","Hamirpur",
    "Hapur","Hardoi","Hathras","Jalaun","Jaunpur","Jhansi","Kannauj",
    "Kanpur Dehat","Kanpur Nagar","Kasganj","Kaushambi","Lakhimpur Kheri",
    "Kushinagar","Lalitpur","Lucknow","Maharajganj","Mahoba","Mainpuri",
    "Mathura","Mau","Meerut","Mirzapur","Moradabad","Muzaffarnagar","Pilibhit",
    "Pratapgarh","Prayagraj","Rae Bareli","Rampur","Saharanpur","Sambhal",
    "Sant Kabir Nagar","Shahjahanpur","Shamli","Shrawasti","Siddharthnagar",
    "Sitapur","Sonbhadra","Sultanpur","Unnao","Varanasi"
  ],
  "Uttarakhand": [
    "Almora","Bageshwar","Chamoli","Champawat","Dehradun","Haridwar","Nainital",
    "Pauri Garhwal","Pithoragarh","Rudraprayag","Tehri Garhwal",
    "Udham Singh Nagar","Uttarkashi"
  ],
  "West Bengal": [
    "Alipurduar","Bankura","Birbhum","Cooch Behar","Dakshin Dinajpur",
    "Darjeeling","Hooghly","Howrah","Jalpaiguri","Jhargram","Kalimpong",
    "Kolkata","Malda","Murshidabad","Nadia","North 24 Parganas",
    "Paschim Bardhaman","Paschim Medinipur","Purba Bardhaman","Purba Medinipur",
    "Purulia","South 24 Parganas","Uttar Dinajpur"
  ],

  // Union Territories
  "Andaman & Nicobar Islands": [
    "Nicobar","North & Middle Andaman","South Andaman"
  ],
  "Chandigarh": ["Chandigarh"],
  "Dadra & Nagar Haveli and Daman & Diu": [
    "Dadra & Nagar Haveli","Daman","Diu"
  ],
  "Delhi": [
    "Central Delhi","East Delhi","New Delhi","North Delhi","North East Delhi",
    "North West Delhi","Shahdara","South Delhi","South East Delhi",
    "South West Delhi","West Delhi"
  ],
  "Jammu & Kashmir": [
    "Anantnag","Bandipora","Baramulla","Budgam","Doda","Ganderbal","Jammu",
    "Kathua","Kishtwar","Kulgam","Kupwara","Poonch","Pulwama","Rajouri",
    "Ramban","Reasi","Samba","Shopian","Srinagar","Udhampur"
  ],
  "Ladakh": ["Kargil","Leh"],
  "Lakshadweep": ["Lakshadweep"],
  "Puducherry": ["Karaikal","Mahe","Puducherry","Yanam"]
};

/* ---- Taluks / Tehsils / Blocks / Mandals — keyed by state → district ---- */
const INDIA_TALUKS = {
  "Tamil Nadu": {
    "Ariyalur":        ["Ariyalur","Jayankondam","Sendurai","Udayarpalayam"],
    "Chengalpattu":    ["Chengalpattu","Cheyyur","Maduranthakam","Pallavaram","Tambaram","Tirukalukundram","Vandalur"],
    "Chennai":         ["Ambattur","Egmore-Nungambakkam","Mylapore-Triplicane","Perambur-Purasawalkam","Sholinganallur","Tambaram","Tondiarpet"],
    "Coimbatore":      ["Annur","Coimbatore North","Coimbatore South","Kinathukadavu","Mettupalayam","Pollachi","Sulur","Valparai"],
    "Cuddalore":       ["Bhuvanagiri","Chidambaram","Cuddalore","Kattumannarkoil","Kurinjipadi","Panruti","Vriddhachalam"],
    "Dharmapuri":      ["Dharmapuri","Harur","Nallampalli","Pappireddipatti","Pennagaram"],
    "Dindigul":        ["Attur","Dindigul","Gujiliamparai","Natham","Nilakkottai","Oddanchatram","Palani","Reddiarpalayam","Vadamadurai","Vedasandur"],
    "Erode":           ["Bhavani","Erode","Gobichettipalayam","Kodumudi","Modakkurichi","Perundurai","Sathyamangalam"],
    "Kallakurichi":    ["Chinnasalem","Kallakurichi","Sankarapuram","Tirukoilur","Ulundurpet"],
    "Kancheepuram":    ["Kancheepuram","Kundrathur","Sriperumbudur","Uthiramerur","Walajabad"],
    "Kanyakumari":     ["Agastheeswaram","Kalkulam","Killiyoor","Thovalai","Vilavancode"],
    "Karur":           ["Aravakurichi","Kadavur","Karur","Krishnarayapuram","Kulithalai","Manmangalam"],
    "Krishnagiri":     ["Bargur","Denkanikottai","Hosur","Krishnagiri","Pochampalli","Uthangarai","Veppanahalli"],
    "Madurai":         ["Kallupatti","Madurai East","Madurai North","Madurai South","Madurai West","Melur","Peraiyur","Tirupparankundram","Usilampatti","Vadipatti"],
    "Mayiladuthurai":  ["Kuthalam","Mayiladuthurai","Papanasam","Sirkazhi","Thalainayar"],
    "Nagapattinam":    ["Kilvelur","Kollidam","Nagapattinam","Thirumarugal","Vedaranyam"],
    "Namakkal":        ["Kolli Hills","Kumarapalayam","Mohanur","Namakkal","Pallipalayam","Paramathi-Velur","Rasipuram","Sendamangalam","Tiruchengode"],
    "Nilgiris":        ["Coonoor","Gudalur","Kotagiri","Ooty (Udhagamandalam)","Pandalur"],
    "Perambalur":      ["Alathur","Perambalur","Veppanthattai"],
    "Pudukkottai":     ["Alangudi","Aranthangi","Avudaiyarkoil","Gandarvakottai","Iluppur","Karambakudi","Kulathur","Manamelkudi","Ponnamaravathi","Pudukkottai","Tirumayam","Viralimalai"],
    "Ramanathapuram":  ["Kadaladi","Kamuthi","Mudukulathur","Paramakudi","Ramanathapuram","Rameswaram","Tiruvadanai"],
    "Ranipet":         ["Arakkonam","Arcot","Nemili","Ranipet","Sholinghur","Walajah"],
    "Salem":           ["Attur","Edappadi","Gangavalli","Mettur","Omalur","Salem","Sankari","Valapady","Yercaud"],
    "Sivaganga":       ["Devakottai","Ilayangudi","Kalayarkoil","Karaikudi","Manamadurai","Sivaganga"],
    "Tenkasi":         ["Alangulam","Kadayanallur","Sankarankovil","Shencottai","Tenkasi","Thiruvengadam"],
    "Thanjavur":       ["Budalur","Kumbakonam","Orathanadu","Papanasam","Pattukkottai","Peravurani","Thanjavur","Thiruvidaimarudur"],
    "Theni":           ["Andipatti","Bodinayakanur","Periyakulam","Theni-Allinagaram","Uthamapalayam"],
    "Thoothukudi":     ["Ettayapuram","Kovilpatti","Ottapidaram","Sathankulam","Srivaikundam","Thoothukudi","Tiruchendur"],
    "Tiruchirappalli": ["Lalgudi","Manachanallur","Marungapuri","Musiri","Srirangam","Thottiyam","Tiruverambur","Tiruchirappalli"],
    "Tirunelveli":     ["Ambasamudram","Cheranmahadevi","Manur","Nanguneri","Palayamkottai","Radhapuram","Tirunelveli"],
    "Tirupattur":      ["Ambur","Jolarpet","Natrampalli","Tirupattur","Vaniyambadi"],
    "Tiruppur":        ["Avanashi","Dharapuram","Gudimangalam","Kangayam","Madathukulam","Palladam","Tiruppur","Uthukuli"],
    "Tiruvallur":      ["Ambattur","Avadi","Minjur","Ponneri","Poonamallee","Red Hills","Sholavaram","Tiruvallur","Tiruttani","Uthukottai"],
    "Tiruvannamalai":  ["Arni","Cheyyar","Chetpet","Jawadhu Hills","Kalasapakkam","Kilpennathur","Polur","Tiruvannamalai","Vandavasi","Venbakkam"],
    "Tiruvarur":       ["Kodavasal","Mannargudi","Nannilam","Needamangalam","Papanasam","Tiruvarur","Valangaiman"],
    "Vellore":         ["Anaicut","Gudiyatham","Katpadi","Pernambut","Vellore","Virinchipuram"],
    "Villupuram":      ["Gingee","Kandachipuram","Marakkanam","Mugaiyur","Nallur","Rishivandiyam","Tindivanam","Vikravandi","Villupuram"],
    "Virudhunagar":    ["Aruppukkottai","Kariapatti","Rajapalayam","Sivakasi","Srivilliputhur","Tiruchuli","Virudhunagar","Watrap"]
  },
  "Karnataka": {
    "Bagalkote":       ["Bagalkote","Bilagi","Hungund","Ilkal","Jamkhandi","Mudhol","Rabkavi Banhatti"],
    "Ballari":         ["Ballari","Hadagali","Hagaribommanahalli","Hospete","Kudligi","Sandur","Siruguppa"],
    "Belagavi":        ["Athani","Bailhongal","Belagavi","Chikkodi","Gokak","Hukkeri","Khanapur","Raibag","Ramdurg","Savadatti"],
    "Bengaluru Rural": ["Devanahalli","Doddaballapur","Hosakote","Nelamangala"],
    "Bengaluru Urban": ["Anekal","Bangalore East","Bangalore North","Bangalore South","Yeshwanthpura"],
    "Bidar":           ["Aurad","Basavakalyan","Bhalki","Bidar","Humnabad"],
    "Chamarajanagara": ["Chamarajanagara","Gundlupet","Kollegal","Yelandur"],
    "Chikkaballapura": ["Bagepalli","Chikkaballapura","Chintamani","Gauribidanur","Gudibanda","Sidlaghatta"],
    "Chikkamagaluru":  ["Chikkamagaluru","Kadur","Koppa","Mudigere","N.R. Pura","Sringeri","Tarikere"],
    "Chitradurga":     ["Challakere","Chitradurga","Hiriyur","Holalkere","Hosadurga","Molakalmuru"],
    "Dakshina Kannada":["Bantwal","Belthangady","Mangaluru","Moodabidri","Puttur","Sullia"],
    "Davanagere":      ["Channagiri","Davanagere","Harihar","Harpanahalli","Jagalur","Nyamathi"],
    "Dharwad":         ["Dharwad","Hubli","Kalghatgi","Kundgol","Navalgund"],
    "Gadag":           ["Gadag-Betageri","Mundargi","Nargund","Ron","Shirahatti"],
    "Hassan":          ["Alur","Arakalagudu","Arsikere","Belur","Channarayapatna","Hassan","Holenarasipur","Sakleshpur"],
    "Haveri":          ["Byadagi","Hanagal","Haveri","Hirekerur","Ranebennur","Savanur","Shiggaon"],
    "Kalaburagi":      ["Afzalpur","Aland","Chincholi","Chittapur","Jevargi","Kalaburagi","Sedam"],
    "Kodagu":          ["Madikeri","Somwarpet","Virajpet"],
    "Kolar":           ["Bangarpet","Kolar","Malur","Mulbagal","Srinivaspur"],
    "Koppal":          ["Gangavathi","Koppal","Kushtagi","Yelburga"],
    "Mandya":          ["Kirugavalu","Krishnarajapete","Maddur","Malavalli","Mandya","Nagamangala","Pandavapura","Shrirangapattana"],
    "Mysuru":          ["Heggadadevankote","Hunsur","K.R. Nagar","Mysuru","Nanjangud","Periyapatna","T. Narasipur"],
    "Raichur":         ["Devadurga","Lingsugur","Manvi","Raichur","Sindhanur"],
    "Ramanagara":      ["Channapatna","Kanakapura","Magadi","Ramanagara"],
    "Shivamogga":      ["Bhadravati","Hosanagara","Sagara","Shikaripura","Shivamogga","Soraba","Thirthahalli"],
    "Tumakuru":        ["Chiknayakanhalli","Gubbi","Koratagere","Kunigal","Madhugiri","Pavagada","Sira","Tiptur","Tumakuru","Turuvekere"],
    "Udupi":           ["Karkala","Kundapura","Udupi"],
    "Uttara Kannada":  ["Ankola","Bhatkal","Dandeli","Haliyal","Honnavar","Joida","Karwar","Kumta","Mundgod","Siddapur","Sirsi","Yellapur"],
    "Vijayapura":      ["Basavana Bagewadi","Indi","Muddebihal","Sindagi","Vijayapura"],
    "Vijayanagara":    ["Hagaribommanahalli","Hosapete","Kampli","Kottur","Kudligi"],
    "Yadgir":          ["Gurumitkal","Hunsagi","Shorapur","Surpur","Yadgir"]
  },
  "Kerala": {
    "Alappuzha":           ["Ambalappuzha","Chengannur","Cherthala","Kuttanad","Mavelikara"],
    "Ernakulam":           ["Aluva","Kanayannur","Kothamangalam","Kochi","Muvattupuzha","North Paravur"],
    "Idukki":              ["Devikulam","Idukki","Peermade","Thodupuzha","Udumbanchola"],
    "Kannur":              ["Iritty","Kannur","Payyannur","Thalassery"],
    "Kasaragod":           ["Hosdurg","Kasaragod","Manjeshwaram"],
    "Kollam":              ["Chathanoor","Chadayamangalam","Kottarakkara","Kulathuppuzha","Pathanapuram","Punalur","Sasthamcotta"],
    "Kottayam":            ["Changanassery","Kanjirappally","Kottayam","Meenachil","Vaikom"],
    "Kozhikode":           ["Koyilandy","Kozhikode","Mukkam","Thamarassery","Vadakara"],
    "Malappuram":          ["Ernad","Malappuram","Manjeri","Nilambur","Perinthalmanna","Tirur","Tirurangadi"],
    "Palakkad":            ["Alathur","Chittur-Tattamangalam","Mannarkad","Ottappalam","Palakkad"],
    "Pathanamthitta":      ["Adoor","Konni","Kozhencherry","Mallappally","Pathanamthitta","Ranni","Thiruvalla"],
    "Thiruvananthapuram":  ["Chirayinkeezhu","Kattakada","Nedumangad","Neyyattinkara","Thiruvananthapuram","Varkala"],
    "Thrissur":            ["Chalakudy","Kodungallur","Mukundapuram","Thrissur"],
    "Wayanad":             ["Kalpetta","Mananthavady","Sulthan Bathery"]
  },
  "Andhra Pradesh": {
    "Visakhapatnam":               ["Anakapalle","Bheemunipatnam","Narsipatnam","Paderu","Visakhapatnam"],
    "Guntur":                      ["Bapatla","Chebrolu","Guntur","Mangalagiri","Narasaraopet","Ponnur","Tenali"],
    "Krishna":                     ["Gudivada","Machilipatnam","Nandigama","Nuzvid","Vijayawada"],
    "East Godavari":               ["Amalapuram","Kakinada","Peddapuram","Rajahmundry","Ramachandrapuram"],
    "West Godavari":               ["Bhimavaram","Eluru","Narsapur","Palacole","Tanuku"],
    "Chittoor":                    ["Chittoor","Madanapalle","Palamaner","Puthalapattu","Tirupati"],
    "Kurnool":                     ["Adoni","Alur","Atmakur","Kurnool","Nandyal"],
    "YSR Kadapa":                  ["Badvel","Jammalamadugu","Kadapa","Mydukur","Proddatur","Rajampet"],
    "Srikakulam":                  ["Amadalavalasa","Narasannapeta","Palakonda","Rajam","Sompeta","Srikakulam","Tekkali"],
    "Vizianagaram":                ["Bobbili","Cheepurupalli","Gajapathinagaram","Srungavarapukota","Vizianagaram"]
  },
  "Telangana": {
    "Hyderabad":          ["Charminar","Khairatabad","Secunderabad"],
    "Rangareddy":         ["Chevella","Ibrahimpatnam","Maheshwaram","Rajendranagar","Shamshabad","Vikarabad"],
    "Medchal-Malkajgiri": ["Alwal","Balanagar","Kompally","Malkajgiri","Medchal","Quthbullapur"],
    "Warangal":           ["Hanamkonda","Warangal","Wardannapet"],
    "Karimnagar":         ["Choppadandi","Huzurabad","Jagtial","Karimnagar","Manthani","Peddapalli"],
    "Nizamabad":          ["Armoor","Banswada","Bodhan","Kamareddy","Nizamabad"],
    "Khammam":            ["Khammam","Kothagudem","Madhira","Yellandu"],
    "Nalgonda":           ["Bhongir","Devarakonda","Miryalaguda","Nalgonda","Suryapet"],
    "Mahbubnagar":        ["Achampet","Alampur","Gadwal","Mahbubnagar","Narayanpet","Wanaparthy"]
  },
  "Maharashtra": {
    "Ahmednagar":    ["Ahmednagar","Akole","Jamkhed","Karjat","Kopargaon","Nevasa","Parner","Pathardi","Rahata","Rahuri","Sangamner","Shevgaon","Shrigonda","Shrirampur"],
    "Akola":         ["Akola","Akot","Balapur","Barshitakli","Murtizapur","Patur","Telhara"],
    "Amravati":      ["Achalpur","Amravati","Anjangaon Surji","Chandur Bazar","Chikhaldara","Daryapur","Dhamangaon Railway","Morshi","Teosa","Warud"],
    "Aurangabad (Chhatrapati Sambhajinagar)": ["Aurangabad","Gangapur","Kannad","Khuldabad","Paithan","Phulambri","Silod","Soyegaon","Vaijapur"],
    "Beed":          ["Ambejogai","Ashti","Beed","Dharur","Georai","Kaij","Majalgaon","Parali Vaijnath","Patoda","Wadwani"],
    "Buldhana":      ["Buldhana","Chikhli","Deulgaon Raja","Khamgaon","Lonar","Malkapur","Mehkar","Nandura","Shegaon","Sindkhed Raja"],
    "Chandrapur":    ["Bhadravati","Brahmapuri","Chandrapur","Chimur","Gondpipri","Mul","Nagbhid","Rajura","Sindewahi","Warora"],
    "Dhule":         ["Dhule","Sakri","Shirpur","Sindkheda"],
    "Gadchiroli":    ["Aheri","Armori","Bhamragad","Chamorshi","Dhanora","Etapalli","Gadchiroli","Korchi","Kurkheda","Sironcha"],
    "Gondia":        ["Amgaon","Arjuni Morgaon","Deori","Gondia","Goregaon","Salekasa","Tirora"],
    "Hingoli":       ["Aundha Nagnath","Basmath","Hingoli","Kalamnuri","Sengaon"],
    "Jalgaon":       ["Amalner","Bhusawal","Chalisgaon","Chopda","Dharangaon","Erandol","Jalgaon","Jamner","Muktainagar","Pachora","Parola","Raver","Yawal"],
    "Jalna":         ["Ambad","Badnapur","Bhokardan","Ghansawangi","Jafrabad","Jalna","Mantha","Partur"],
    "Kolhapur":      ["Ajra","Bhudargad","Chandgad","Gadhinglaj","Hatkanangale","Kagal","Karvir","Panhala","Radhanagari","Shahuwadi","Shirol"],
    "Latur":         ["Ahmadpur","Ausa","Chakur","Deoni","Jalkot","Latur","Nilanga","Renapur","Udgir"],
    "Mumbai City":   ["Colaba","Kurla","Borivali"],
    "Mumbai Suburban":["Andheri","Borivali","Kurla"],
    "Nagpur":        ["Hingna","Kamthi","Katol","Nagpur Rural","Nagpur Urban","Narkhed","Parseoni","Ramtek","Saoner","Umred"],
    "Nanded":        ["Ardhapur","Bhokar","Biloli","Degloor","Dharmabad","Hadgaon","Kandhar","Kinwat","Loha","Mukhed","Nanded","Umri"],
    "Nandurbar":     ["Akkalkuwa","Nandurbar","Nawapur","Shahada","Taloda"],
    "Nashik":        ["Baglan","Chandwad","Deola","Dindori","Igatpuri","Kalwan","Malegaon","Nashik","Nifad","Peint","Sinnar","Surgana","Trimbakeshwar","Yeola"],
    "Osmanabad (Dharashiv)": ["Bhum","Kalamb","Lohara","Osmanabad","Paranda","Tuljapur","Umarga","Washi"],
    "Palghar":       ["Dahanu","Jawhar","Mokhada","Palghar","Talasari","Vasai","Vikramgad","Wada"],
    "Parbhani":      ["Gangakhed","Jintur","Manwath","Parbhani","Pathri","Purna","Selu","Sonpeth"],
    "Pune":          ["Ambegaon","Baramati","Bhor","Daund","Haveli","Indapur","Junnar","Khed","Maval","Mulshi","Pune City","Purandar","Shirur","Velhe"],
    "Raigad":        ["Alibag","Karjat","Khalapur","Mahad","Mangaon","Mhasla","Murud","Panvel","Pen","Poladpur","Roha","Shrivardhan","Tala","Uran"],
    "Ratnagiri":     ["Chiplun","Dapoli","Guhagar","Khed","Lanja","Mandangad","Rajapur","Ratnagiri","Sangameshwar"],
    "Sangli":        ["Atpadi","Jat","Kadegaon","Kavathemahankal","Khanapur","Miraj","Palus","Shirala","Tasgaon","Walwa"],
    "Satara":        ["Jaoli","Karad","Khandala","Khatav","Koregaon","Mahabaleshwar","Man","Patan","Phaltan","Satara","Wai"],
    "Sindhudurg":    ["Deogad","Dodamarg","Kankavli","Kudal","Malvan","Sawantwadi","Vaibhavwadi","Vengurla"],
    "Solapur":       ["Akkalkot","Barshi","Karmala","Madha","Malshiras","Mangalvedha","Mohol","Pandharpur","Sangola","Solapur North","Solapur South"],
    "Thane":         ["Ambarnath","Bhiwandi","Kalyan","Murbad","Shahapur","Thane","Ulhasnagar"],
    "Wardha":        ["Arvi","Ashti","Deoli","Hinganghat","Karanja","Samudrapur","Seloo","Wardha"],
    "Washim":        ["Karanja","Malegaon","Mangrulpir","Manora","Risod","Washim"],
    "Yavatmal":      ["Arni","Darwha","Digras","Ghatanji","Kalamb","Mahagaon","Maregaon","Ner","Pandharkawada","Pusad","Ralegaon","Umarkhed","Wani","Yavatmal","Zari-Jamani"]
  },
  "Gujarat": {
    "Ahmedabad":     ["Ahmedabad City","Bavla","Daskroi","Detroj-Rampura","Dhandhuka","Dholera","Dholka","Mandal","Sanand","Viramgam"],
    "Amreli":        ["Amreli","Babra","Bagasra","Dhari","Jafrabad","Khambha","Lathi","Liliya","Rajula","Savarkundla"],
    "Anand":         ["Anand","Anklav","Borsad","Khambhat","Petlad","Sojitra","Tarapur","Umreth"],
    "Aravalli":      ["Bayad","Bhiloda","Dhansura","Malpur","Meghraj","Modasa"],
    "Banaskantha":   ["Amirgadh","Bhabhar","Danta","Dantiwada","Deesa","Dhanera","Kankrej","Lakhani","Palanpur","Suigam","Tharad","Vav"],
    "Bharuch":       ["Amod","Ankleshwar","Bharuch","Hansot","Jambusar","Jhagadia","Netrang","Vagra","Walia"],
    "Bhavnagar":     ["Bhavnagar","Gariadhar","Ghogha","Mahuva","Palitana","Sihor","Talaja","Umrala","Vallabhipur"],
    "Gandhinagar":   ["Dahegam","Gandhinagar","Kalol","Mansa"],
    "Jamnagar":      ["Dhrol","Jamnagar","Jodia","Kalavad","Lalpur","Okhamandal"],
    "Junagadh":      ["Bhesan","Junagadh","Keshod","Mangrol","Mendarda","Vanthali","Visavadar"],
    "Kutch":         ["Abdasa","Anjar","Bhachau","Bhuj","Gandhidham","Lakhpat","Mandvi","Mundra","Nakhatrana","Rapar"],
    "Patan":         ["Chanasma","Harij","Patan","Radhanpur","Sami","Santalpur","Sidhpur"],
    "Rajkot":        ["Dhoraji","Gondal","Jasdan","Jetpur","Kotda-Sangani","Lodhika","Paddhari","Rajkot","Upleta","Wankaner"],
    "Surat":         ["Bardoli","Kamrej","Mangrol","Mandvi","Olpad","Palsana","Surat City","Umarpada"],
    "Vadodara":      ["Dabhoi","Karjan","Padra","Savli","Shinor","Vadodara","Vaghodia"],
    "Valsad":        ["Dharampur","Kaprada","Pardi","Umbergaon","Valsad","Vapi"]
  },
  "Rajasthan": {
    "Ajmer":         ["Ajmer","Beawar","Bhinai","Jawaja","Kekri","Kishangarh","Masuda","Nasirabad","Pushkar","Sarwar"],
    "Alwar":         ["Alwar","Bansur","Behror","Kishangarh Bas","Kotkasim","Laxmangarh","Mundawar","Neemrana","Rajgarh","Ramgarh","Thanagazi","Tijara"],
    "Bikaner":       ["Bikaner","Chhatargarh","Kolayat","Lunkaransar","Nokha","Poogal"],
    "Bharatpur":     ["Bayana","Bharatpur","Deeg","Kaman","Kumher","Nadbai","Nagar","Pahari","Rupbas","Weir"],
    "Jaipur":        ["Amber","Bassi","Chaksu","Dudu","Jamwa Ramgarh","Jaipur","Kotputli","Phagi","Sambhar Lake","Sanganer","Shahpura"],
    "Jodhpur":       ["Bilara","Bhopalgarh","Jodhpur","Luni","Mandore","Osian","Shergarh","Tinwari"],
    "Kota":          ["Itawa","Kanwas","Kota","Ladpura","Pipalda","Ramganj Mandi","Sangod"],
    "Sikar":         ["Danta Ramgarh","Dhod","Fatehpur","Khandela","Lachhmangarh","Neem Ka Thana","Patan","Reengus","Shri Madhopur","Sikar"],
    "Udaipur":       ["Girwa","Gogunda","Jhadol","Kherwara","Kotra","Lasadiya","Mavli","Rishabhdeo","Salumbar","Sarada","Udaipur","Vallabhnagar"],
    "Jaisalmer":     ["Fatehgarh","Jaisalmer","Pokaran","Sam"],
    "Chittorgarh":   ["Begun","Bhadesar","Bari Sadri","Chittorgarh","Dungla","Gangrar","Nimbahera","Pratapgarh","Rawatbhata"]
  },
  "Punjab": {
    "Amritsar":      ["Ajnala","Amritsar","Atari","Baba Bakala","Majitha","Patti"],
    "Jalandhar":     ["Jalandhar","Jalandhar West","Nakodar","Nawashahr","Phillaur","Shahkot"],
    "Ludhiana":      ["Jagraon","Khanna","Ludhiana East","Ludhiana West","Raikot","Samrala"],
    "Patiala":       ["Nabha","Patiala","Rajpura","Sanour"],
    "Mohali (SAS Nagar)": ["Derabassi","Kharar","Mohali"],
    "Bathinda":      ["Bathinda","Phul","Rampura Phul","Talwandi Sabo"],
    "Gurdaspur":     ["Batala","Dhariwal","Fatehgarh Churian","Gurdaspur","Dera Baba Nanak","Kahnuwan"],
    "Hoshiarpur":    ["Dasuya","Garhshankar","Hoshiarpur","Mukerian","Tanda"]
  },
  "Haryana": {
    "Ambala":        ["Ambala","Barara","Mullana","Naraingarh","Saha","Shahzadpur"],
    "Faridabad":     ["Ballabhgarh","Faridabad"],
    "Gurugram":      ["Gurugram","Pataudi","Sohna"],
    "Hisar":         ["Adampur","Agroha","Barwala","Hansi","Hisar","Narnaund","Uklana"],
    "Karnal":        ["Assandh","Gharaunda","Indri","Karnal","Nilokheri"],
    "Panipat":       ["Bapauli","Israna","Madlauda","Panipat","Samalkha"],
    "Rohtak":        ["Asthal Bohar","Kalanaur","Lakhan Majra","Rohtak"],
    "Sonipat":       ["Ganaur","Gohana","Kharkhoda","Murthal","Rai","Sonipat"],
    "Yamunanagar":   ["Bilaspur","Jagadhri","Radaur","Sadhaura","Yamunanagar"]
  },
  "Delhi": {
    "Central Delhi":    ["Daryaganj","Karol Bagh","Paharganj"],
    "East Delhi":       ["Gandhi Nagar","Preet Vihar","Vivek Vihar"],
    "New Delhi":        ["Chanakyapuri","Connaught Place","Parliament Street"],
    "North Delhi":      ["Civil Lines","Kotwali","Model Town","Sadar Bazar"],
    "North East Delhi": ["Karawal Nagar","Mustafabad","Seemapuri"],
    "North West Delhi": ["Alipur","Bawana","Narela","Rohini"],
    "Shahdara":         ["Gandhi Nagar","Seelampur","Shahdara"],
    "South Delhi":      ["Hauz Khas","Kalkaji","Mehrauli","Saket"],
    "South East Delhi": ["Lajpat Nagar","Okhla"],
    "South West Delhi": ["Dwarka","Kapashera","Vasant Vihar"],
    "West Delhi":       ["Janakpuri","Moti Nagar","Punjabi Bagh","Rajouri Garden"]
  },
  "Uttar Pradesh": {
    "Lucknow":           ["Bakshi Ka Talab","Lucknow","Mal","Mohanlalganj","Sarojini Nagar"],
    "Agra":              ["Agra","Bah","Etmadpur","Fatehabad","Fatehpur Sikri","Jagner","Kheragarh","Pinahat"],
    "Varanasi":          ["Arajiline","Chiraigaon","Harahua","Kashi Vidyapeeth","Pindra","Sewapuri","Varanasi"],
    "Prayagraj":         ["Allahabad","Bara","Chail","Handia","Karchhana","Meja","Phulpur","Shankargarh","Soraon"],
    "Kanpur Nagar":      ["Bilhaur","Ghatampur","Kalyanpur","Kanpur","Maheshpur"],
    "Meerut":            ["Hapur","Meerut","Mawana","Sardhana"],
    "Mathura":           ["Baldeo","Chhata","Govardhan","Mahaban","Mat","Mathura","Mant","Nandgaon","Raya"],
    "Ghaziabad":         ["Ghaziabad","Loni","Modinagar","Muradnagar","Tronica City"],
    "Gautam Buddha Nagar":["Dadri","Jewar","Noida"],
    "Gorakhpur":         ["Bansgaon","Campierganj","Chauri Chaura","Gola","Gorakhpur","Haveli","Khajni","Sahjanwa"],
    "Allahabad":         ["Allahabad","Chail","Handia","Meja","Phulpur","Shankargarh","Soraon"]
  },
  "Madhya Pradesh": {
    "Bhopal":    ["Berasia","Bhopal","Huzur","Phanda"],
    "Indore":    ["Depalpur","Indore","Mhow","Sanwer"],
    "Gwalior":   ["Bhitarwar","Dabra","Gwalior"],
    "Jabalpur":  ["Jabalpur","Panagar","Patan","Shahpura","Sihora"],
    "Ujjain":    ["Barnagar","Ghattia","Khachrod","Mahidpur","Nagda","Tarana","Ujjain"],
    "Sagar":     ["Bina-Etawa","Banda","Deori","Khurai","Rahatgarh","Rehli","Sagar"],
    "Rewa":      ["Gangev","Huzur","Mauganj","Rewa","Sirmaur","Teonthar"],
    "Satna":     ["Amarpatan","Birsinghpur","Maihar","Nagod","Rampur Baghelan","Satna","Uchehara"]
  },
  "Bihar": {
    "Patna":       ["Danapur","Daniawan","Fatuha","Khusrupur","Masaurhi","Maner","Patna City","Phulwari","Sampatchak"],
    "Gaya":        ["Atri","Bodh Gaya","Dobhi","Gaya","Gurua","Khizersarai","Konch","Manpur","Mohanpur","Sherghati","Tekari","Wazirganj"],
    "Muzaffarpur": ["Bochahan","Gaighat","Kanti","Kurhani","Meenapur","Motipur","Muzaffarpur","Paroo","Sakra","Saraiya"],
    "Bhagalpur":   ["Bhagalpur","Bihpur","Gopalpur","Jagdishpur","Naugachhia","Pirpainti"],
    "Darbhanga":   ["Benipur","Biraul","Darbhanga","Ghanshyampur","Jale","Kusheshwasthan","Manigachhi","Singhwara"],
    "Nalanda":     ["Asthawan","Bihar Sharif","Chandi","Ekangarsarai","Giryak","Hilsa","Harnaut","Islampur","Noorsarai","Rahui","Rajgir","Silao"]
  },
  "West Bengal": {
    "Kolkata":           ["Kolkata"],
    "North 24 Parganas": ["Barasat","Barrackpore","Basirhat","Bongaon","Habra","Sandeshkhali"],
    "South 24 Parganas": ["Alipore","Baruipur","Canning","Diamond Harbour","Joynagar","Mathurapur"],
    "Howrah":            ["Howrah","Uluberia"],
    "Hooghly":           ["Arambagh","Chandernagore","Chinsurah","Serampore","Tarakeswar"],
    "Murshidabad":       ["Baharampur","Beldanga","Domkal","Farakka","Jangipur","Kandi","Lalbagh","Murshidabad","Nabagram","Raghunathganj","Sagardighi"],
    "Nadia":             ["Krishnanagar","Nabadwip","Ranaghat","Shantipur","Tehatta"],
    "Paschim Bardhaman": ["Asansol","Kulti","Raniganj"],
    "Purba Bardhaman":   ["Bardhaman","Bhatar","Jamalpur","Kalna","Katwa","Ketugram","Memari","Raina"],
    "Birbhum":           ["Bolpur","Dubrajpur","Illambazar","Mayureswar","Nalhati","Rampurhat","Sainthia","Siuri"]
  },
  "Himachal Pradesh": {
    "Shimla":    ["Chopal","Jubbal","Kasumpti","Mashobra","Rampur","Rohru","Shimla","Shimla Rural","Theog"],
    "Kangra":    ["Baijnath","Dehra","Dharamshala","Fatehpur","Hamirpur","Indora","Jawali","Kangra","Nagrota Bagwan","Nurpur","Palampur"],
    "Mandi":     ["Balh","Chachyot","Dharampur","Gohar","Jogindernagar","Karsog","Mandi","Nihri","Sarkaghat","Sundernagar"],
    "Kullu":     ["Anni","Banjar","Kullu","Nirmand"],
    "Solan":     ["Arki","Kandaghat","Kasauli","Nalagarh","Solan"],
    "Sirmaur":   ["Nahan","Paonta Sahib","Rajgarh","Shillai"]
  },
  "Uttarakhand": {
    "Dehradun":          ["Chakrata","Dehradun","Doiwala","Vikasnagar"],
    "Haridwar":          ["Bhagwanpur","Haridwar","Laksar","Roorkee"],
    "Nainital":          ["Haldwani","Kaladhungi","Lalkuan","Nainital","Ramnagar"],
    "Pauri Garhwal":     ["Bironkhal","Duggadda","Dwarikhal","Khirsu","Lansdowne","Pauri","Rikhnikhal","Thalisain","Yamkeshwar"],
    "Tehri Garhwal":     ["Bhilangana","Chamba","Deoprayag","Jaunpur","Kirtinagar","Narendranagar","New Tehri","Pratapnagar"],
    "Udham Singh Nagar": ["Bazpur","Gadarpur","Jaspur","Kashipur","Khatima","Kichha","Rudrapur","Sitarganj"],
    "Almora":            ["Almora","Bhainsiyachana","Dhauladevi","Dwarahat","Jainti","Lamgara","Salt","Someshwar"],
    "Chamoli":           ["Chamoli","Dewal","Gairsain","Ghansali","Joshimath","Karnprayag","Narayanbagar","Pokhari","Tharali"]
  },
  "Jharkhand": {
    "Ranchi":   ["Angara","Bundu","Chanho","Kanke","Khunti","Lapung","Mandar","Namkum","Ormanjhi","Ratu","Silli","Sonahatu","Tamar"],
    "Dhanbad":  ["Baghmara","Baliapur","Dhanbad","Nirsa","Topchanchi","Tundi"],
    "Bokaro":   ["Bermo","Bokaro","Chas","Chandankiyari","Gomia","Jaridih","Nawadih","Peterbar"],
    "Giridih":  ["Bengabad","Bagodar","Birni","Deori","Dhanwar","Gandey","Giridih","Gawan","Jamua","Pirtand","Suriya","Tisri"],
    "East Singhbhum": ["Baharagora","Boram","Dhalbhumgarh","Ghatsila","Jamshedpur","Jugsalai","Potka"]
  },
  "Odisha": {
    "Khordha":  ["Balianta","Balipatna","Bhubaneswar","Bolagarh","Chilika","Jatni","Khordha","Tangi"],
    "Cuttack":  ["Athagarh","Banki","Barabati-Cuttack","Baramba","Dampara","Kantapara","Mahanga","Narasinghpur","Nischintakoili","Salipur","Tigiria"],
    "Puri":     ["Brahmagiri","Delang","Gop","Kakatpur","Kanas","Konark","Nimapara","Pipili","Puri","Satyabadi","Sadar"],
    "Ganjam":   ["Aska","Bhanjanagar","Berhampur","Boudh","Chikiti","Chtrapur","Digapahandi","Hinjili","Khallikote","Kodala","Polasara","Purusottampur","Sanakhemundi","Sorada","Surada"]
  },
  "Assam": {
    "Kamrup Metropolitan": ["Dispur","Guwahati","Hajo","North Guwahati"],
    "Kamrup":  ["Boko","Chamaria","Chayani","Goroimari","Hajo","Kamalpur","Nagarbera","Palashbari","Rangia","Rani"],
    "Dibrugarh":["Barbarua","Dibrugarh","Joypur","Khowang","Lahowal","Tingkhong"],
    "Jorhat":  ["Jorhat","Mariani","Titabar"],
    "Nagaon":  ["Dhing","Hojai","Lumding","Nagaon","Raha","Samaguri"],
    "Cachar":  ["Hailakandi","Katigorah","Lakhipur","Silchar","Sonai","Udharbond"]
  },
  "Puducherry": {
    "Puducherry": ["Ariyankuppam","Bahour","Mannadipet","Nettapakkam","Ozhukarai","Villiyanur"],
    "Karaikal":   ["Karaikal","Karaikal Ammaiyar","Nedungadu","Neravy","Thirunallar"],
    "Mahe":       ["Mahe"],
    "Yanam":      ["Yanam"]
  },
  "Jammu & Kashmir": {
    "Jammu":    ["Akhnoor","Bishnah","Jammu","Khour","Marh","Nagrota","RS Pura","Suchetgarh"],
    "Srinagar": ["Eidgah","Hazratbal","Khanyar","Pantha Chowk","Shankara Charya"],
    "Baramulla": ["Baramulla","Boniyar","Kreeri","Pattan","Rafiabad","Sopore","Tangmarg","Uri"],
    "Anantnag": ["Anantnag","Bijbehara","Dooru","Pahalgam","Shangus","Srigufwara"]
  },
  "Goa": {
    "North Goa": ["Bardez","Bicholim","Mapusa","Panaji","Pernem","Ponda","Sattari","Tiswadi"],
    "South Goa": ["Canacona","Dharbandora","Mormugao","Quepem","Salcete","Sanguem"]
  }
};

const DEPARTMENTS = [
  "Revenue Department",
  "Registration & Stamps",
  "Police Department",
  "Municipal Administration & Water Supply",
  "Transport Department (RTO)",
  "Electricity Board / DISCOM",
  "Agriculture Department",
  "Health & Family Welfare",
  "School Education",
  "Higher Education",
  "Civil Supplies (PDS / Ration)",
  "Employment & Training",
  "Social Welfare & Nutritious Meal",
  "Housing Board / Development Authority",
  "Gram Panchayat / Panchayat Union",
  "Town Panchayat",
  "Town & Country Planning",
  "Forest Department",
  "Commercial Taxes (GST)",
  "Labour & Employment",
  "Fisheries Department",
  "Highways Department",
  "Public Works Department (PWD)",
  "Industries & Commerce",
  "Cooperative Societies",
  "Animal Husbandry & Veterinary Services",
  "Handlooms & Textiles",
  "Tourism",
  "Fire & Rescue Services",
  "Legal Metrology (Weights & Measures)",
  "Drug Control (FDA)",
  "Archaeology",
  "Prison Department",
  "Courts (Judiciary)",
  "Water Resources Department",
  "Other / Not Listed"
];

/* ------------------------------------------------
   DESIGNATIONS — keyed by department
------------------------------------------------ */
const DEPT_DESIGNATIONS = {
  "Revenue Department": [
    "Village Administrative Officer (VAO)",
    "Firka Revenue Inspector (RI)",
    "Deputy Tahsildar",
    "Tahsildar",
    "Revenue Divisional Officer (RDO)",
    "Sub-Collector",
    "District Collector",
    "Junior Assistant / Typist"
  ],
  "Registration & Stamps": [
    "Document Writer / Typist",
    "Sub-Registrar",
    "District Registrar",
    "Stamp Vendor",
    "Inspector General of Registration"
  ],
  "Police Department": [
    "Constable",
    "Head Constable",
    "Sub-Inspector (SI)",
    "Inspector of Police",
    "Deputy Superintendent (Dy. SP)",
    "Superintendent of Police (SP)",
    "Station Writer / Record Keeper"
  ],
  "Municipal Administration & Water Supply": [
    "Bill Collector",
    "Sanitary Inspector",
    "Health Inspector",
    "Building Inspector",
    "Town Planning Officer",
    "Junior Engineer",
    "Assistant Engineer",
    "Executive Engineer",
    "Commissioner"
  ],
  "Transport Department (RTO)": [
    "Motor Vehicle Inspector (MVI)",
    "Assistant Motor Vehicle Inspector",
    "Licensing Officer",
    "Cashier / Clerk",
    "Deputy Regional Transport Officer (DRTO)",
    "Regional Transport Officer (RTO)"
  ],
  "Electricity Board / DISCOM": [
    "Lineman / Helper",
    "Assistant Lineman (ALM)",
    "Junior Engineer (JE)",
    "Assistant Engineer (AE)",
    "Assistant Executive Engineer (AEE)",
    "Executive Engineer (EE)",
    "Divisional Engineer (DE)"
  ],
  "Agriculture Department": [
    "Agricultural Extension Officer (AEO)",
    "Assistant Director of Agriculture (ADA)",
    "Deputy Director of Agriculture",
    "Block Technology Manager"
  ],
  "Health & Family Welfare": [
    "Sanitary Inspector",
    "Health Inspector",
    "Food Safety Officer (FSO)",
    "Drug Inspector",
    "Medical Officer",
    "Pharmacist / Store Keeper"
  ],
  "School Education": [
    "Headmaster / Headmistress",
    "School Teacher",
    "Block Education Officer (BEO)",
    "District Education Officer (DEO)",
    "Clerk / Typist"
  ],
  "Higher Education": [
    "Clerk / Administrative Staff",
    "Assistant Registrar",
    "Registrar",
    "Principal",
    "Inspector of Colleges"
  ],
  "Civil Supplies (PDS / Ration)": [
    "Ration Shop Dealer / FPS Owner",
    "Supply Inspector",
    "Taluk Supply Officer (TSO)",
    "Deputy Director (Civil Supplies)"
  ],
  "Employment & Training": [
    "Employment Officer",
    "Apprenticeship Advisor",
    "Clerical Staff"
  ],
  "Social Welfare & Nutritious Meal": [
    "Anganwadi Worker",
    "Child Development Project Officer (CDPO)",
    "Welfare Inspector",
    "District Social Welfare Officer (DSWO)"
  ],
  "Housing Board / Development Authority": [
    "Assistant Engineer",
    "Executive Engineer",
    "Estate Officer",
    "Allotment Officer"
  ],
  "Gram Panchayat / Panchayat Union": [
    "Village Panchayat President",
    "Panchayat Development Officer (PDO)",
    "Block Development Officer (BDO)",
    "Overseer / Junior Engineer"
  ],
  "Town Panchayat": [
    "Executive Officer (Town Panchayat)",
    "Bill Collector",
    "Overseer / Junior Engineer"
  ],
  "Town & Country Planning": [
    "Draftsman / Technical Assistant",
    "Planning Officer",
    "Deputy Director (Town Planning)",
    "Director of Town & Country Planning"
  ],
  "Forest Department": [
    "Forest Guard",
    "Forest Watcher",
    "Forest Range Officer (FRO)",
    "Deputy Forest Range Officer",
    "Assistant Conservator of Forests"
  ],
  "Commercial Taxes (GST)": [
    "Commercial Tax Inspector",
    "Commercial Tax Officer (CTO)",
    "Assistant Commissioner (CT)",
    "Deputy Commissioner (CT)"
  ],
  "Labour & Employment": [
    "Labour Inspector",
    "Assistant Labour Officer",
    "Labour Officer",
    "Deputy Commissioner of Labour"
  ],
  "Fisheries Department": [
    "Fisheries Development Officer",
    "Assistant Director of Fisheries"
  ],
  "Highways Department": [
    "Road Inspector",
    "Junior Engineer (Highways)",
    "Assistant Engineer (Highways)",
    "Executive Engineer (Highways)"
  ],
  "Public Works Department (PWD)": [
    "Junior Engineer (PWD)",
    "Assistant Engineer (PWD)",
    "Assistant Executive Engineer (AEE)",
    "Executive Engineer (EE)",
    "Superintending Engineer (SE)"
  ],
  "Industries & Commerce": [
    "Industrial Promotion Officer",
    "Deputy Director (Industries)",
    "Assistant Commissioner (Industries)"
  ],
  "Cooperative Societies": [
    "Manager (Cooperative Bank)",
    "Inspector of Cooperative Societies",
    "Registrar of Cooperative Societies"
  ],
  "Animal Husbandry & Veterinary Services": [
    "Veterinary Assistant Surgeon",
    "Veterinary Officer",
    "Assistant Director (AH)"
  ],
  "Handlooms & Textiles": [
    "Inspector (Handlooms)",
    "Deputy Director (Textiles)"
  ],
  "Tourism": [
    "Tourist Information Officer",
    "Deputy Director (Tourism)"
  ],
  "Fire & Rescue Services": [
    "Fireman",
    "Leading Fireman",
    "Fire Station Officer",
    "District Fire Officer"
  ],
  "Legal Metrology (Weights & Measures)": [
    "Inspector (Legal Metrology)",
    "Deputy Controller (Legal Metrology)"
  ],
  "Drug Control (FDA)": [
    "Drug Inspector",
    "Deputy Director (Drugs)",
    "Food Safety Officer"
  ],
  "Archaeology": [
    "Assistant Director (Archaeology)",
    "Site Supervisor"
  ],
  "Prison Department": [
    "Warder / Jail Guard",
    "Head Warder",
    "Deputy Jailor",
    "Jailor"
  ],
  "Courts (Judiciary)": [
    "Court Clerk / Reader",
    "Process Server / Peon",
    "Stamp Vendor (Court)",
    "Typist / Copyist",
    "Bench Clerk"
  ],
  "Water Resources Department": [
    "Junior Engineer (WRD)",
    "Assistant Engineer (WRD)",
    "Executive Engineer (WRD)"
  ],
  "Other / Not Listed": [
    "Junior Assistant / Clerk",
    "Senior Assistant",
    "Typist",
    "Bill Collector",
    "Section Officer",
    "Superintendent",
    "Deputy Director",
    "Assistant Director",
    "Director",
    "Commissioner"
  ]
};

/* ------------------------------------------------
   TASKS — keyed by department
------------------------------------------------ */
const DEPT_TASKS = {
  "Revenue Department": [
    "Birth Certificate",
    "Death Certificate",
    "Community / Caste Certificate",
    "Income Certificate",
    "Nativity / Domicile Certificate",
    "Residential Certificate",
    "Patta / Chitta Transfer",
    "Land Survey & Boundary Marking",
    "Mutation of Land Records",
    "Encumbrance Certificate (EC)",
    "Adangal / Land Record Extract",
    "Land Conversion",
    "Patta Correction",
    "Special Marriage Certificate"
  ],
  "Registration & Stamps": [
    "Property / Sale Deed Registration",
    "Gift Deed Registration",
    "Mortgage / Loan Document Registration",
    "Lease Agreement Registration",
    "Will Registration",
    "Power of Attorney (POA) Registration",
    "Partition Deed Registration",
    "Settlement Deed Registration",
    "Encumbrance Certificate (EC)",
    "Market Value Assessment"
  ],
  "Police Department": [
    "FIR Filing / Case Registration",
    "Police Verification / Character Certificate",
    "Bail Processing",
    "Case Closure or Compromise",
    "Passport Police Verification",
    "Complaint Registration",
    "Release of Impounded Vehicle",
    "NOC for Event / Public Gathering",
    "Stolen Property Recovery",
    "Missing Person Report",
    "Traffic Challan / Fine Waiver"
  ],
  "Municipal Administration & Water Supply": [
    "Building Plan Approval",
    "Occupancy Certificate",
    "Trade Licence",
    "Water Connection (New)",
    "Sewage / Drainage Connection",
    "Property Tax Assessment / Reduction",
    "Birth Certificate (Municipal)",
    "Death Certificate (Municipal)",
    "Marriage Certificate",
    "Encroachment Regularisation",
    "Name / Address Change in Records",
    "Road Cutting Permission"
  ],
  "Transport Department (RTO)": [
    "Driving Licence (New)",
    "Driving Licence Renewal",
    "Vehicle Registration (New RC)",
    "Vehicle Transfer (Ownership Change)",
    "NOC for Vehicle Transfer to Another State",
    "Fitness Certificate (Commercial Vehicle)",
    "Commercial Vehicle Permit",
    "Duplicate RC / Driving Licence",
    "Fancy / Specific Number Plate",
    "Address Change in RC"
  ],
  "Electricity Board / DISCOM": [
    "New Electricity Connection",
    "Load Enhancement (Additional Units)",
    "Transformer Installation / Upgrade",
    "Fault Repair Priority",
    "Meter Replacement / Testing",
    "Name Transfer on EB Account",
    "DG Set / Captive Power Approval",
    "Solar Panel Grid Connection"
  ],
  "Agriculture Department": [
    "PM-KISAN Subsidy Disbursement",
    "Crop Insurance Claim (PMFBY)",
    "Seed / Fertilizer Subsidy",
    "Agricultural Loan NOC",
    "Soil Health Card / Testing",
    "Drip / Sprinkler Irrigation Subsidy",
    "Farm Mechanisation Scheme"
  ],
  "Health & Family Welfare": [
    "Birth Certificate (Hospital)",
    "Death Certificate (Hospital)",
    "Pharmacy / Drug Licence (New)",
    "Clinical Establishment Registration",
    "Food Safety Licence (FSSAI)",
    "AYUSH Clinic Licence",
    "Medical Equipment NOC"
  ],
  "School Education": [
    "Transfer Certificate (TC)",
    "Scholarship Processing / Disbursement",
    "School Admission (Government School)",
    "Mid-Day Meal Records",
    "Uniform / Book Kit Scheme",
    "Sports Quota Admission",
    "Certificate Attestation"
  ],
  "Higher Education": [
    "Scholarship Processing / Disbursement",
    "College Admission (Govt / Aided)",
    "Exam Marks / Certificate",
    "Certificate Verification / Attestation",
    "Migration Certificate",
    "College Affiliation NOC"
  ],
  "Civil Supplies (PDS / Ration)": [
    "Ration Card (New)",
    "Ration Card Name / Address Update",
    "Aadhaar Linking with Ration Card",
    "Ration Card Surrender / Cancellation",
    "LPG Connection NOC",
    "Essential Commodities Allotment"
  ],
  "Employment & Training": [
    "Employment Registration / Renewal",
    "Apprenticeship Enrolment",
    "Skill Training Programme",
    "Job Card (MGNREGS)"
  ],
  "Social Welfare & Nutritious Meal": [
    "Old Age Pension",
    "Widow Pension",
    "Disability Pension",
    "Chief Minister's Marriage Assistance",
    "SC / ST / BC Scholarship",
    "Anganwadi Admission",
    "Inter-Caste Marriage Incentive"
  ],
  "Housing Board / Development Authority": [
    "New House / Plot Allotment",
    "Khata Transfer",
    "Loan Processing / NOC",
    "Completion Certificate",
    "Lease to Own Deed"
  ],
  "Gram Panchayat / Panchayat Union": [
    "Water Connection (Panchayat)",
    "Building Permission (Panchayat)",
    "No-Objection Certificate (NOC)",
    "Property Tax",
    "Road / Drain Work Prioritisation",
    "Death / Birth Certificate (Panchayat)",
    "MGNREGS Job Card",
    "Encroachment Regularisation (Panchayat)"
  ],
  "Town Panchayat": [
    "Water Connection (Town Panchayat)",
    "Building Permission",
    "Property Tax",
    "Trade Licence",
    "Birth / Death Certificate"
  ],
  "Town & Country Planning": [
    "Layout Approval",
    "Change of Land Use (CLU)",
    "Building Permit (High-Rise / Large)",
    "Planning Permission",
    "Regularisation of Unauthorised Construction"
  ],
  "Forest Department": [
    "Tree-Felling Permission",
    "Wildlife NOC",
    "Forest Land Encroachment Settlement",
    "Eco-Tourism Permit",
    "Timber / Wood Transportation Permit"
  ],
  "Commercial Taxes (GST)": [
    "GST Registration",
    "Tax Assessment / Clearance Certificate",
    "Refund of Input Tax Credit (ITC)",
    "E-Way Bill Issue",
    "Trade Licence from CT Dept"
  ],
  "Labour & Employment": [
    "Shop & Establishment Licence",
    "Factory Licence / Renewal",
    "Provident Fund (PF) Settlement",
    "ESI Card / Claim",
    "Labour NOC",
    "Minimum Wages Compliance"
  ],
  "Fisheries Department": [
    "Fishing Boat Registration",
    "Fishing Licence",
    "Diesel Subsidy for Fishermen",
    "Financial Assistance Scheme"
  ],
  "Highways Department": [
    "Road Cutting Permission",
    "Encroachment on Highway Removal",
    "Road Repair / Pothole Prioritisation",
    "Service Road Access"
  ],
  "Public Works Department (PWD)": [
    "Water Supply Connection (PWD)",
    "Drainage Work Prioritisation",
    "Canal / Irrigation Water Access",
    "Building NOC (Near Canal / Drain)",
    "Tender / Contract Award"
  ],
  "Industries & Commerce": [
    "Industrial Land Allotment",
    "Factory / Industry Licence",
    "SIPCOT / TIDCO Plot",
    "Export / Import NOC"
  ],
  "Cooperative Societies": [
    "Co-operative Society Registration",
    "Loan Approval (Cooperative Bank)",
    "Membership Enrolment"
  ],
  "Animal Husbandry & Veterinary Services": [
    "Livestock Health Certificate",
    "Veterinary Inspection / Treatment",
    "Animal Transport Permit"
  ],
  "Handlooms & Textiles": [
    "Weaver ID Card / Scheme",
    "Powerloom Registration",
    "Cluster Development Subsidy"
  ],
  "Tourism": [
    "Hotel / Homestay Licence",
    "Tour Operator Licence",
    "Entry Permit (Heritage / Forest Site)"
  ],
  "Fire & Rescue Services": [
    "Fire NOC (Building)",
    "Fire NOC (Factory / Industry)",
    "Fire NOC (Hotel / Restaurant)",
    "Fire Equipment Inspection"
  ],
  "Legal Metrology (Weights & Measures)": [
    "Weighing Scale Inspection / Stamp",
    "Petrol Pump Nozzle Verification",
    "Packaged Commodity Inspection"
  ],
  "Drug Control (FDA)": [
    "Drug / Pharmacy Licence (New)",
    "Drug Licence Renewal",
    "Drug Testing Prioritisation",
    "Food Adulteration Complaint"
  ],
  "Archaeology": [
    "Heritage Site Permit",
    "Excavation Permission",
    "Export / Sale of Antique NOC"
  ],
  "Prison Department": [
    "Parole / Furlough",
    "Prison Visit Permit",
    "Bail Document Processing"
  ],
  "Courts (Judiciary)": [
    "Case Filing",
    "Certified Copy of Judgment / Order",
    "Bail Application",
    "Case Hearing Prioritisation",
    "Warrant / Summons Processing",
    "Stamp Paper Procurement"
  ],
  "Water Resources Department": [
    "Irrigation Water Access",
    "Canal / Drain Repair Priority",
    "Water Body Encroachment Settlement",
    "Dam / Reservoir Related Clearance"
  ],
  "Other / Not Listed": [
    "Certificate / Document Processing",
    "Scheme / Subsidy Application",
    "Licence / Permit",
    "NOC / Clearance",
    "Inspection / Approval",
    "Payment / Fee Collection",
    "Service / Utility Connection"
  ]
};

const PAYMENT_CATEGORIES = ["Money / Cash", "Favor", "Gift"];

const PAYMENT_SUBCHOICES = {
  "Money / Cash": [
    "Cash (In Person)",
    "UPI — GPay / PhonePe / BHIM",
    "Bank Transfer (NEFT / RTGS / IMPS)",
    "Cheque / Demand Draft",
    "Intermediary / Agent",
    "Other"
  ],
  "Favor": [
    "Job / Transfer / Posting",
    "Contract / Tender Award",
    "Admission / Seat in Institution",
    "Permit / Licence / Clearance",
    "Promotion / Performance Favour",
    "Vacations / Trip",
    "Movie",
    "Sports",
    "Concert",
    "Charity / Donation",
    "Sexual Arrangements and the Like",
    "Other Favour"
  ],
  "Gift": [
    "Food / Meals",
    "Liquor",
    "Crackers",
    "Gold",
    "Luxury Goods",
    "Real Estate",
    "Other Gift"
  ]
};

// Merge additional district taluk data into INDIA_TALUKS
(function extendTaluks() {
  const ext = {
    "Andhra Pradesh": {
      "Alluri Sitharama Raju": ["Chintoor","Devipatnam","Rampachodavaram","V.R. Puram","Yetapaka"],
      "Anakapalli": ["Anakapalli","Chodavaram","Kasimkota","Nakkapalli","Payakaraopeta","Yellamanchili"],
      "Ananthapuramu": ["Anantapur","Dharmavaram","Guntakal","Hindupur","Kadiri","Rayadurgam","Tadipatri","Uravakonda"],
      "Annamayya": ["Kalikiri","Mydukur","Pulivendula","Rajampet","Rayachoti"],
      "Bapatla": ["Addanki","Bapatla","Chirala","Inkollu","Parchur","Repalle"],
      "Eluru": ["Denduluru","Eluru","Kaikaluru","Nuzividu","Unguturu"],
      "Kakinada": ["Gollaprolu","Kakinada","Pithapuram","Samarlakota","Thondangi"],
      "Konaseema (Dr. B.R. Ambedkar)": ["Amalapuram","Mummidivaram","Ramachandrapuram","Razole","Uppalaguptam"],
      "Manyam (Parvathipuram)": ["Kurupam","Palakonda","Parvathipuram","Seethampeta"],
      "Nandyal": ["Allagadda","Atmakur","Nandikotkur","Nandyal","Srisailam"],
      "NTR": ["Jaggayyapeta","Nandigama","Tiruvuru","Vijayawada Rural"],
      "Palnadu": ["Dachepalle","Gurazala","Macherla","Narasaraopet","Sattenapalle"],
      "Prakasam": ["Chirala","Giddalur","Kandukur","Markapur","Ongole","Podili"],
      "Sri Potti Sriramulu Nellore": ["Atmakur","Gudur","Kavali","Nellore","Sullurpeta","Venkatagiri"],
      "Sri Sathya Sai": ["Dharmavaram","Kadiri","Madanapalle","Penukonda","Puttaparthi"],
      "Tirupati": ["Satyavedu","Srikalahasti","Sullurpeta","Tirupati"]
    },
    "Arunachal Pradesh": {
      "Anjaw": ["Hayuliang","Manchal","Mekezung"],
      "Capital Complex (Itanagar)": ["Itanagar","Naharlagun","Nirjuli"],
      "Changlang": ["Bordumsa","Changlang","Jairampur","Kharsang","Miao","Nampong"],
      "Dibang Valley": ["Anini","Mipi","Nacho"],
      "East Kameng": ["Bana","Bameng","Chayangtajo","Seppa"],
      "East Siang": ["Mebo","Nari","Pasighat","Ruksin"],
      "Kamle": ["Kamle","Dite Dime"],
      "Kra Daadi": ["Palin","Tali"],
      "Kurung Kumey": ["Damin","Koloriang","Sarli"],
      "Lepa Rada": ["Basar","Yomcha"],
      "Lohit": ["Lekang","Namsai","Tezu","Wakro"],
      "Longding": ["Kanubari","Longding","Pumao","Wakka"],
      "Lower Dibang Valley": ["Koronu","Roing","Saltua","Dambuk"],
      "Lower Siang": ["Bame","Likabali","Ziro"],
      "Lower Subansiri": ["Daporijo","Dumporijo","Jamin","Ziro"],
      "Namsai": ["Chongkham","Lekang","Namsai"],
      "Pakke Kessang": ["Pakke Kessang","Seijosa"],
      "Papum Pare": ["Balijan","Doimukh","Sagalee"],
      "Shi Yomi": ["Mechuka","Mono","Tato"],
      "Siang": ["Boleng","Panging","Yingkiong"],
      "Tirap": ["Deomali","Khonsa","Lazu"],
      "Upper Dibang Valley": ["Anini","Dambuk"],
      "Upper Siang": ["Mariyang","Tuting","Yingkiong"],
      "Upper Subansiri": ["Daporijo","Dumporijo","Taliha"],
      "West Kameng": ["Bomdila","Kalaktang","Rupa","Tenga"],
      "West Siang": ["Aalo","Gensi","Liromoba","Mechuka"]
    },
    "Assam": {
      "Bajali": ["Barama","Bejimora","Pathsala"],
      "Baksa": ["Baska","Goreswar","Mushalpur","Tamulpur"],
      "Barpeta": ["Barpeta","Barpeta Road","Chenga","Howly","Sorbhog"],
      "Biswanath": ["Biswanath Chariali","Gohpur","Sootea"],
      "Bongaigaon": ["Bongaigaon","Boitamari","Manikpur"],
      "Charaideo": ["Charaideo","Sonari"],
      "Chirang": ["Bijni","Chirang","Sidli"],
      "Darrang": ["Dalgaon","Mangaldoi","Sipajhar"],
      "Dhemaji": ["Dhemaji","Jonai","Sissiborgaon"],
      "Dhubri": ["Bilasipara","Chapar","Dhubri","Gauripur","Golakganj"],
      "Dima Hasao": ["Haflong","Mahur"],
      "Goalpara": ["Dhupdhara","Goalpara","Krishnai"],
      "Golaghat": ["Bokakhat","Dergaon","Golaghat","Sarupathar"],
      "Hailakandi": ["Algapur","Hailakandi","Lala"],
      "Hojai": ["Doboka","Hojai","Lumding"],
      "Karbi Anglong": ["Bokajan","Diphu","Hamren","Howraghat","Lumbajong"],
      "Karimganj": ["Badarpur","Karimganj","Nilambazar","Patharkandi"],
      "Kokrajhar": ["Gossaigaon","Kokrajhar"],
      "Lakhimpur": ["Dhakuakhana","Lakhimpur","Narayanpur"],
      "Majuli": ["Majuli"],
      "Morigaon": ["Jagiroad","Laharighat","Morigaon"],
      "Nalbari": ["Nalbari","Tihu"],
      "Sivasagar": ["Sivasagar","Nazira","Thowra"],
      "Sonitpur": ["Biswanath","Dhekiajuli","Gabharu","Tezpur"],
      "South Salmara-Mankachar": ["Mankachar","South Salmara"],
      "Tamulpur": ["Tamulpur","Tihu"],
      "Tinsukia": ["Doom Dooma","Margherita","Tinsukia"],
      "Udalguri": ["Bhairabkunda","Kalaigaon","Udalguri"],
      "West Karbi Anglong": ["Baithalangso","Bongaon","Rongram"]
    },
    "Bihar": {
      "Araria": ["Araria","Forbesganj","Jokihat","Kursakatta","Narpatganj"],
      "Arwal": ["Arwal","Kaler","Kurtha"],
      "Aurangabad": ["Aurangabad","Daudnagar","Deo","Goh","Nabinagar","Rafiganj"],
      "Banka": ["Amarpur","Banka","Barahat","Baunsi","Katoria","Rajoun"],
      "Begusarai": ["Begusarai","Birpur","Dandari","Garhpura","Mansurchak","Teghra"],
      "Bhojpur": ["Ara","Bihiya","Jagdishpur","Piro","Sandesh"],
      "Buxar": ["Buxar","Chausa","Dumraon","Itarhi","Rajpur","Simri"],
      "East Champaran": ["Adapur","Areraj","Chakia","Motihari","Pakridayal","Raxaul","Sugauli"],
      "Gopalganj": ["Barauli","Gopalganj","Kuchaikot","Sidhwalia","Uchkagaon"],
      "Jamui": ["Chakai","Gidhour","Jhajha","Jamui","Sikandra"],
      "Jehanabad": ["Ghoshi","Hulasganj","Jehanabad","Kako","Modanganj"],
      "Kaimur": ["Adhaura","Bhabua","Chainpur","Chand","Kudra","Mohania","Nuaon"],
      "Katihar": ["Katihar","Korha","Manihari","Pranpur"],
      "Khagaria": ["Alauli","Chautham","Khagaria","Mansi","Parbatta"],
      "Kishanganj": ["Bahadurganj","Dighalbank","Kishanganj","Kochadhaman","Pothia"],
      "Lakhisarai": ["Barahiya","Halsi","Lakhisarai","Ramgarh Chowk","Surajgarha"],
      "Madhepura": ["Alamnagar","Ghailarh","Kumarkhand","Madhepura","Murliganj"],
      "Madhubani": ["Benipatti","Jainagar","Jhanjharpur","Madhubani","Phulparas","Rahika"],
      "Munger": ["Dharhara","Kharagpur","Munger","Sangrampur","Tarapur"],
      "Nawada": ["Hisua","Nawada","Rajauli","Sirdala","Warsaliganj"],
      "Purnia": ["Baisi","Bhawanipur","Kasba","Purnia"],
      "Rohtas": ["Bikramganj","Dehri","Dinara","Nasriganj","Rohtas","Sasaram"],
      "Saharsa": ["Mahishi","Naupada","Saharsa","Simri Bakhtiarpur","Sour Bazar"],
      "Samastipur": ["Bibhutipur","Dalsinghsarai","Mohiuddinagar","Pusa","Samastipur"],
      "Saran": ["Amnour","Chapra","Dighwara","Maker","Marhaura","Revelganj"],
      "Sheikhpura": ["Ariyari","Barbigha","Sheikhpura"],
      "Sheohar": ["Piprahi","Sheohar","Tariani"],
      "Sitamarhi": ["Bajpatti","Belsand","Nanpur","Parihar","Pupri","Riga","Sitamarhi"],
      "Siwan": ["Darauli","Goriakothi","Hussainganj","Raghunathpur","Siwan"],
      "Supaul": ["Basantpur","Chhatapur","Nirmali","Raghopur","Supaul","Triveniganj"],
      "Vaishali": ["Desri","Hajipur","Jandaha","Lalganj","Mahnar","Patepur","Raja Pakar"],
      "West Champaran": ["Bagaha","Bettiah","Chanpatia","Gaunaha","Madhuban","Narkatiaganj","Ramnagar"]
    },
    "Chandigarh": {
      "Chandigarh": ["Chandigarh North","Chandigarh South","Industrial Area"]
    },
    "Chhattisgarh": {
      "Balod": ["Balod","Dondi","Dondi Lohara","Gunderdehi"],
      "Baloda Bazar": ["Bhatapara","Kasisdol","Palari","Simga"],
      "Balrampur": ["Balrampur","Kusmi","Rajpur","Shankargarh","Wadrafnagar"],
      "Bastar": ["Bakawand","Bastar","Jagdalpur","Lohandiguda"],
      "Bemetara": ["Bemetara","Berla","Navagarh","Saja"],
      "Bijapur": ["Bhairamgarh","Bijapur","Usur"],
      "Bilaspur": ["Bilaspur","Bilha","Kota","Lormi","Mungeli","Pendra","Takhatpur"],
      "Dantewada": ["Dantewada","Geedam","Katekalyan","Konta"],
      "Dhamtari": ["Dhamtari","Kurud","Magarlod","Nagri"],
      "Durg": ["Bhilai","Durg","Patan"],
      "Gariaband": ["Bindranavargarh","Chhura","Deobhog","Gariaband","Mainpur"],
      "Gaurela-Pendra-Marwahi": ["Gaurela","Marwahi","Pendra"],
      "Janjgir-Champa": ["Akaltara","Baloda","Jaijaipur","Janjgir","Nawagaon","Pamgarh","Sakti"],
      "Jashpur": ["Bagicha","Duldula","Jashpur","Kansabel","Pathalgaon"],
      "Kabirdham": ["Bodla","Kawardha","Pandariya","Sahaspur Lohara"],
      "Kanker": ["Antagarh","Bhanupratapur","Charama","Durgukondal","Kanker","Narharpur"],
      "Khairagarh-Chhuikhadan-Gandai": ["Chhuikhadan","Gandai","Khairagarh"],
      "Kondagaon": ["Farasgaon","Kondagaon","Makdi","Narayanpur"],
      "Korba": ["Kartala","Katghora","Korba","Pali"],
      "Koriya": ["Baikunthpur","Bharatpur","Janakpur","Manendragarh","Sonhat"],
      "Mahasamund": ["Bagbahra","Basna","Mahasamund","Pithora","Saraipali"],
      "Manendragarh-Chirmiri-Bharatpur": ["Bharatpur","Chirmiri","Manendragarh"],
      "Mohla-Manpur-Ambagarh Chowki": ["Ambagarh Chowki","Manpur","Mohla"],
      "Mungeli": ["Lormi","Mungeli","Patharia"],
      "Narayanpur": ["Narayanpur","Orchha"],
      "Raigarh": ["Dharamjaigarh","Gharghoda","Lailunga","Raigarh","Sarangarh","Tamnar"],
      "Raipur": ["Abhanpur","Arang","Dharsiwa","Raipur","Tilda"],
      "Rajnandgaon": ["Chhuria","Dongargaon","Khujji","Rajnandgaon"],
      "Sakti": ["Janjgir","Sakti"],
      "Sarangarh-Bilaigarh": ["Bilaigarh","Sarangarh"],
      "Sukma": ["Chintalnar","Konta","Sukma"],
      "Surajpur": ["Bhaiyathan","Premnagar","Ramanujganj","Surajpur"],
      "Surguja": ["Ambikapur","Lakhanpur","Lundra","Premnagar","Surajpur","Udaipur"]
    },
    "Dadra & Nagar Haveli and Daman & Diu": {
      "Dadra & Nagar Haveli": ["Dadra","Nagar Haveli","Silvassa"],
      "Daman": ["Daman","Moti Daman","Nani Daman"],
      "Diu": ["Diu","Ghogha","Simbor"]
    },
    "Gujarat": {
      "Botad": ["Barwala","Botad","Gadhada","Ranpur"],
      "Chhota Udaipur": ["Bodeli","Chhota Udaipur","Jetpur Pavi","Kavant","Naswadi"],
      "Dahod": ["Dahod","Devgadh Baria","Dhanpur","Fatepura","Garbada","Jhalod","Limkheda","Zalod"],
      "Dang": ["Ahwa","Subir","Waghai"],
      "Devbhoomi Dwarka": ["Bhanvad","Dwarka","Jamjodhpur","Kalyanpur","Khambhalia"],
      "Gir Somnath": ["Kodinar","Sutrapada","Talala","Una","Veraval"],
      "Kheda": ["Kapadvanj","Kathlal","Kheda","Mahemdabad","Matar","Nadiad","Thasra"],
      "Mahisagar": ["Balasinor","Khanpur","Lunawada","Mahisagar","Santrampur","Virpur"],
      "Mehsana": ["Becharaji","Kadi","Mahesana","Siddhpur","Unjha","Vijapur","Visnagar"],
      "Morbi": ["Halvad","Maliya","Morbi","Tankara","Wankaner"],
      "Narmada": ["Dediapada","Garudeshwar","Nandod","Sagbara","Tilakwada"],
      "Navsari": ["Chikhli","Gandevi","Jalalpore","Navsari","Vansda"],
      "Panchmahal": ["Godhra","Halol","Kalol","Morva Hadaf","Shahera"],
      "Porbandar": ["Kutiyana","Porbandar","Ranavav"],
      "Sabarkantha": ["Bayad","Dhansura","Himmatnagar","Idar","Khedbrahma","Modasa","Prantij","Talod"],
      "Surendranagar": ["Chuda","Dhrangadhra","Halvad","Limbdi","Muli","Sayla","Surendranagar","Wadhwan"],
      "Tapi": ["Dolvan","Nizar","Songadh","Uchhal","Ukai","Valod","Vyara"]
    },
    "Haryana": {
      "Bhiwani": ["Bawani Khera","Bhiwani","Loharu","Siwani","Tosham"],
      "Charkhi Dadri": ["Badhara","Charkhi Dadri"],
      "Fatehabad": ["Bhatthu Kalan","Fatehabad","Jakhal","Ratia","Tohana"],
      "Jhajjar": ["Bahadurgarh","Beri","Jhajjar","Machhrauli","Matanhail"],
      "Jind": ["Jind","Julana","Narwana","Pillu Khera","Safidon","Uchana"],
      "Kaithal": ["Guhla","Kaithal","Kalayat","Pundri","Rajound","Siwan"],
      "Kurukshetra": ["Babain","Ismailabad","Ladwa","Pehowa","Shahabad","Thanesar"],
      "Mahendragarh": ["Ateli","Kanina","Mahendragarh","Nangal Chaudhary","Narnaul"],
      "Nuh": ["Ferozepur Jhirka","Nagina","Nuh","Punhana","Taoru"],
      "Palwal": ["Hassanpur","Hathin","Hodal","Palwal"],
      "Panchkula": ["Barwala","Morni","Panchkula","Raipur Rani"],
      "Rewari": ["Bawal","Dharuhera","Jatusana","Kosli","Rewari"],
      "Sirsa": ["Dabwali","Ellenabad","Nathusari Chopta","Rania","Sirsa"]
    },
    "Himachal Pradesh": {
      "Bilaspur": ["Bilaspur","Gehrwin","Ghumarwin","Jhanduta","Naina Devi","Namhol"],
      "Chamba": ["Bharmour","Chamba","Churah","Dalhousie","Holi","Pangi","Tissa"],
      "Hamirpur": ["Bhoranj","Hamirpur","Nadaun","Sujanpur","Tira Sujanpur"],
      "Kinnaur": ["Kalpa","Nichar","Pooh"],
      "Lahaul & Spiti": ["Lahaul","Spiti"],
      "Una": ["Amb","Bangana","Gagret","Haroli","Mehatpur","Una"]
    },
    "Jammu & Kashmir": {
      "Bandipora": ["Bandipora","Gurez","Hajin","Sumbal"],
      "Budgam": ["Beerwah","Budgam","Chadoora","Khansahib","Narbal","Soibug"],
      "Doda": ["Bhaderwah","Doda","Mohalla","Thathri"],
      "Ganderbal": ["Ganderbal","Kangan","Lar","Tullamulla","Wakura"],
      "Kathua": ["Billawar","Basohli","Hiranagar","Kathua","Marheen"],
      "Kishtwar": ["Chatroo","Dachhan","Kishtwar","Marwah","Nagseni","Padder"],
      "Kulgam": ["Devsar","Frisal","Kulgam","Pahloo"],
      "Kupwara": ["Handwara","Karnah","Kupwara","Lolab","Sogam","Wagoora"],
      "Poonch": ["Haveli","Mandi","Mendhar","Poonch","Surankote"],
      "Pulwama": ["Aripal","Awantipora","Pampore","Pulwama","Tral"],
      "Rajouri": ["Budhal","Darhal","Kalakote","Nowshera","Rajouri","Sunderbani","Thanamandi"],
      "Ramban": ["Banihal","Batote","Ramban","Ramsoo"],
      "Reasi": ["G.G. Garh","Mahore","Pouni","Reasi","Talwara"],
      "Samba": ["Bari Brahmana","Ghagwal","Purmandal","Ramgarh","Samba"],
      "Shopian": ["Chitragam","Kellar","Shopian","Zainapora"],
      "Udhampur": ["Basantgarh","Chenani","Majalta","Ramnagar","Udhampur"]
    },
    "Jharkhand": {
      "Chatra": ["Chatra","Itkhori","Kunda","Lawalong","Pratappur","Simaria"],
      "Deoghar": ["Deoghar","Madhupur","Mohanpur","Sarwan"],
      "Dumka": ["Dumka","Gopikandar","Jama","Jarmundi","Masalia","Shikaripara"],
      "Garhwa": ["Bhandaria","Garhwa","Majhiaon","Meral","Nagar Untari","Ranka"],
      "Godda": ["Boarijor","Godda","Mahagama","Pathargama","Poraiyahat","Sundarpahari"],
      "Gumla": ["Bharno","Bishunpur","Chainpur","Ghaghra","Gumla","Kamdara","Raidih"],
      "Hazaribagh": ["Barkagaon","Barichhara","Churchu","Daru","Hazaribagh","Ichak","Katkamsandi"],
      "Jamtara": ["Jamtara","Karmatand","Kundhit","Mihijam","Nala"],
      "Khunti": ["Arki","Karra","Khunti","Murhu","Torpa"],
      "Koderma": ["Domchanch","Jainagar","Koderma","Markatanwa","Satgawan"],
      "Latehar": ["Balumath","Chandwa","Garu","Latehar","Mahuadanr","Manika"],
      "Lohardaga": ["Bhandra","Kisko","Kudu","Lohardaga","Senha"],
      "Pakur": ["Amrapara","Hiranpur","Littipara","Maheshpur","Pakur"],
      "Palamu": ["Chainpur","Chhatarpur","Hussainabad","Leslieganj","Medininagar","Patan"],
      "Ramgarh": ["Chitarpur","Gola","Mandu","Patratu","Ramgarh"],
      "Sahebganj": ["Barharwa","Borio","Pathna","Rajmahal","Sahebganj","Taljhari","Udhwa"],
      "Seraikela Kharsawan": ["Chandil","Gamharia","Ichagarh","Kharsawan","Kuchai","Neemdih","Seraikela"],
      "Simdega": ["Bano","Bolba","Jaldega","Kolebira","Kurdeg","Simdega","Thethaitangar"],
      "West Singhbhum": ["Chakradharpur","Chaibasa","Goilkera","Jagannathpur","Jhinkpani","Khuntpani","Manoharpur","Noamundi"]
    },
    "Ladakh": {
      "Kargil": ["Drass","Kargil","Sankoo","Shakar Chiktan","Zanskar"],
      "Leh": ["Chang Thang","Durbuk","Khaltsi","Leh","Nubra","Nyoma","Sham"]
    },
    "Lakshadweep": {
      "Lakshadweep": ["Agatti","Amini","Andrott","Chetlat","Kadmat","Kalpeni","Kavaratti","Kiltan","Minicoy"]
    },
    "Madhya Pradesh": {
      "Agar Malwa": ["Agar","Barod","Nalkheda","Susner"],
      "Alirajpur": ["Alirajpur","Bhabra","Jobat","Katthiwara","Sondwa"],
      "Anuppur": ["Anuppur","Jaithari","Kotma","Pushparajgarh"],
      "Ashoknagar": ["Ashoknagar","Chanderi","Isagarh","Mungaoli"],
      "Balaghat": ["Balaghat","Baihar","Birsa","Kanhiwara","Katangi","Lanji","Waraseoni"],
      "Barwani": ["Barwani","Pati","Rajpur","Sendhwa","Thikri"],
      "Betul": ["Atner","Bhainsdehi","Betul","Chicholi","Ghoradongri","Multai","Shahpur"],
      "Bhind": ["Bhind","Gohad","Lahar","Mehgaon","Mirganj"],
      "Burhanpur": ["Burhanpur","Khaknar","Nepanagar"],
      "Chhatarpur": ["Bada Malhera","Bijawar","Chhatarpur","Gaurihar","Nowgong","Rajnagar"],
      "Chhindwara": ["Amarwara","Chaurai","Chhindwara","Harrai","Junnardeo","Pandhurna","Parasia","Saunsar"],
      "Damoh": ["Batiyagarh","Damoh","Hatta","Jabera","Patera","Patharia","Tendukheda"],
      "Datia": ["Bhander","Datia","Indergarh","Seondha"],
      "Dewas": ["Bagli","Dewas","Khategaon","Kannod","Sonkatch"],
      "Dhar": ["Badnawar","Dhar","Dharampuri","Gandhwani","Kukshi","Manawar","Sardarpur"],
      "Dindori": ["Amarpur","Bajag","Dindori","Karanjia","Mehandwani","Shahpura"],
      "Guna": ["Aron","Bamori","Chachoda","Guna","Kumbhraj","Raghogarh"],
      "Harda": ["Harda","Khirkiya","Timarni"],
      "Hoshangabad (Narmadapuram)": ["Babai","Hoshangabad","Itarsi","Kesla","Pipariya","Seoni Malwa","Sohagpur"],
      "Jhabua": ["Jhabua","Jobat","Meghnagar","Petlawad","Ranapur","Thandla"],
      "Katni": ["Bahoriband","Dhimarkheda","Katni","Murwara","Rithi","Vijayraghavgarh"],
      "Khandwa": ["Harsud","Khandwa","Mundi","Pandhana","Punasa"],
      "Khargone": ["Barwaha","Bhikangaon","Gogawa","Kasrawad","Khargone","Maheshwar","Mandleshwar"],
      "Maihar": ["Amarpatan","Kotar","Maihar","Rampur Baghelan","Unchehara"],
      "Mandla": ["Bichhia","Ghughari","Mandla","Mohgaon","Naiwara","Niwas"],
      "Mandsaur": ["Daloda","Garoth","Malhargarh","Mandsaur","Sitamau","Suwasra"],
      "Morena": ["Ambah","Joura","Kailaras","Morena","Pahargarh","Porsa","Sabalgarh"],
      "Mauganj": ["Deotalab","Hanumana","Mauganj","Naigarhi"],
      "Narsinghpur": ["Chichli","Gotegaon","Kareli","Narsinghpur","Tendukheda"],
      "Neemuch": ["Jawad","Manasa","Neemuch","Singoli"],
      "Niwari": ["Niwari","Orchha","Prithvipur"],
      "Pandhurna": ["Pandhurna","Sausar"],
      "Panna": ["Ajaigarh","Gunour","Panna","Pawai","Shahnagar"],
      "Raisen": ["Bareli","Begumganj","Gairatganj","Obaidullaganj","Raisen","Silwani","Udaipura"],
      "Rajgarh": ["Biaora","Jirapur","Khilchipur","Narsinghgarh","Pachore","Rajgarh","Sarangpur"],
      "Ratlam": ["Alot","Bajna","Jaora","Piploda","Ratlam","Sailana"],
      "Sehore": ["Ashta","Budhni","Ichhawar","Nasrullaganj","Rehti","Sehore"],
      "Seoni": ["Barghat","Chhapara","Ghansaur","Keolari","Kurai","Lakhnadon","Seoni"],
      "Shahdol": ["Beohari","Budhur","Jaisinhnagar","Jaitpur","Shahdol","Sohagpur"],
      "Shajapur": ["Agar","Kalapipal","Maksi","Shajapur","Shujalpur","Susner"],
      "Sheopur": ["Karhal","Sheopur","Vijaypur"],
      "Shivpuri": ["Badarwas","Karera","Kolaras","Narwar","Pichhore","Pohari","Shivpuri"],
      "Sidhi": ["Churhat","Rampur Naikin","Sidhi"],
      "Singrauli": ["Baidhan","Chitrangi","Deosar","Singrauli"],
      "Tikamgarh": ["Baldeogarh","Jatara","Khargapur","Niwari","Palera","Prithvipur","Tikamgarh"],
      "Umaria": ["Bandhogarh","Chandia","Manpur","Nowrozabad","Umaria"],
      "Vidisha": ["Basoda","Gyaraspur","Kurwai","Lateri","Nateran","Sironj","Vidisha"]
    },
    "Maharashtra": {
      "Bhandara": ["Bhandara","Lakhani","Mohadi","Pauni","Sakoli","Tumsar"]
    },
    "Manipur": {
      "Bishnupur": ["Bishnupur","Kumbi","Nambol","Oinam"],
      "Chandel": ["Chandel","Chakpikarong","Machi","Tengnoupal"],
      "Churachandpur": ["Churachandpur","Henglep","Saikul","Thanlon","Tipaimukh"],
      "Imphal East": ["Heingang","Jiribam","Keirao","Porompat","Sawombung"],
      "Imphal West": ["Imphal","Lamphel","Patsoi","Sagolband","Sekmai"],
      "Jiribam": ["Jiribam"],
      "Kakching": ["Kakching","Kakchingtabam","Sugnu","Wangjing"],
      "Kamjong": ["Kamjong","Nungba","Phungyar","Willong"],
      "Kangpokpi": ["Kangpokpi","Saikul","Saitu"],
      "Noney": ["Noney","Longmai"],
      "Pherzawl": ["Pherzawl","Tipaimukh"],
      "Senapati": ["Mao","Purul","Senapati","Tadubi"],
      "Tamenglong": ["Khoupum","Nungba","Tamenglong","Tamei"],
      "Tengnoupal": ["Moreh","Pallel","Tengnoupal"],
      "Thoubal": ["Kakching","Lilong","Thoubal","Yairipok"],
      "Ukhrul": ["Chingai","Kambiron","Ukhrul","Phungyar"]
    },
    "Meghalaya": {
      "East Garo Hills": ["Baghmara","Resubelpara"],
      "East Jaintia Hills": ["Khliehriat","Lad Rymbai"],
      "East Khasi Hills": ["Mawkyrwat","Nongpoh","Nongstoin","Shillong","Sohra"],
      "Eastern West Khasi Hills": ["Mairang","Mawshynrut"],
      "North Garo Hills": ["Resubelpara"],
      "Ri Bhoi": ["Nongpoh","Umsning"],
      "South Garo Hills": ["Baghmara","Chokpot"],
      "South West Garo Hills": ["Ampati","Mahendraganj"],
      "South West Khasi Hills": ["Mawkyrwat"],
      "West Garo Hills": ["Dalu","Phulbari","Selsella","Tura"],
      "West Jaintia Hills": ["Jowai"],
      "West Khasi Hills": ["Mairang","Mawkyrwat","Nongstoin"]
    },
    "Mizoram": {
      "Aizawl": ["Aibawk","Aizawl","Darlawn","Phullen","Thingsulthliah"],
      "Champhai": ["Champhai","North Vanlaiphai","Zokhawthar"],
      "Hnahthial": ["Hnahthial"],
      "Khawzawl": ["Khawzawl"],
      "Kolasib": ["Bilkhawthlir","Kolasib","Thingdawl"],
      "Lawngtlai": ["Chawngte","Lawngtlai","Sangau"],
      "Lunglei": ["Lungsen","Lunglei","Tlabung"],
      "Mamit": ["Mamit","West Phaileng"],
      "Saitual": ["Saitual"],
      "Serchhip": ["Buarpui","Serchhip","Thenzawl"],
      "Siaha": ["Lawngtlai","Siaha","Tuipang"]
    },
    "Nagaland": {
      "Chumoukedima": ["Chumoukedima","Medziphema"],
      "Dimapur": ["Dimapur","Medziphema"],
      "Kiphire": ["Kiphire","Pungro"],
      "Kohima": ["Chiephobozou","Jakhama","Kohima","Pfutsero"],
      "Longleng": ["Longleng"],
      "Mokokchung": ["Longchem","Mokokchung","Tuli"],
      "Mon": ["Aboi","Mon","Tobu"],
      "Niuland": ["Niuland"],
      "Noklak": ["Noklak"],
      "Peren": ["Peren","Jalukie"],
      "Phek": ["Chizami","Meluri","Phek"],
      "Shamator": ["Shamator"],
      "Tseminyu": ["Tseminyu"],
      "Tuensang": ["Noksen","Shamator","Tobu","Tuensang"],
      "Wokha": ["Bhandari","Sanis","Wokha"],
      "Zunheboto": ["Akuluto","Suruhoto","Zunheboto"]
    },
    "Odisha": {
      "Angul": ["Angul","Athamallik","Banarpal","Chhendipada","Kaniha","Pallahara","Talcher"],
      "Balangir": ["Balangir","Kantabanji","Loisingha","Patnagarh","Titilagarh","Tusura"],
      "Balasore": ["Balasore","Bahanaga","Bhogarai","Jaleswar","Nilagiri","Simulia","Soro"],
      "Bargarh": ["Ambabhona","Attabira","Bargarh","Bhatli","Bijepur","Boden","Jharbandh","Padampur"],
      "Bhadrak": ["Bhadrak","Bonth","Chandbali","Dhamnagar","Tihidi"],
      "Boudh": ["Boudh","Kantamal","Phulbani"],
      "Deogarh": ["Barkot","Deogarh","Reamal","Tileibani"],
      "Dhenkanal": ["Bhuban","Dhenkanal","Hindol","Kamakhyanagar","Odapada","Parjang"],
      "Gajapati": ["Kashinagar","Paralakhemundi","R. Udayagiri","Rayagada"],
      "Jagatsinghpur": ["Balikuda","Biridi","Borikina","Ersama","Jagatsinghpur","Kujang","Tirtol"],
      "Jajpur": ["Bari","Binjharpur","Danagadi","Dasarathpur","Dharmasala","Jajpur","Korei","Sukinda"],
      "Jharsuguda": ["Brajarajnagar","Jharsuguda","Kolabira","Lakhanpur"],
      "Kalahandi": ["Bhawanipatna","Dharmagarh","Junagarh","Kesinga","Khariar","Lanjigarh","Narla"],
      "Kandhamal": ["Baliguda","G. Udayagiri","Phulbani","Raikia","Tikabali"],
      "Kendrapara": ["Aul","Derabish","Garadpur","Kendrapara","Marsaghai","Patkura","Rajnagar"],
      "Kendujhar": ["Anandapur","Barbil","Champua","Ghasipura","Hatadihi","Kendujhar","Telkoi"],
      "Koraput": ["Boipariguda","Jeypore","Koraput","Kotpad","Laxmipur","Nandapur","Pottangi"],
      "Malkangiri": ["Chitrakonda","Kalimela","Korkunda","Malkangiri","Mathili","Podia"],
      "Mayurbhanj": ["Bahalda","Baripada","Bisoi","Karanjia","Khunta","Rairangpur","Udala"],
      "Nabarangpur": ["Dabugam","Jharigaon","Kosagumuda","Nabarangpur","Papadahandi","Raighar","Umerkote"],
      "Nayagarh": ["Bhapur","Daspalla","Khandapada","Nayagarh","Nuagaon","Odagaon","Ranpur"],
      "Nuapada": ["Boden","Khariar","Komna","Nuapada","Sinapali"],
      "Rayagada": ["Bissamcuttack","Gudari","Gunupur","Kashipur","Kolnara","Rayagada"],
      "Sambalpur": ["Bamra","Dhankauda","Jujumura","Kuchinda","Rairakhol","Sambalpur"],
      "Subarnapur": ["Birmaharajpur","Rairakhol","Sonepur","Subarnapur","Tarbha","Ullunda"],
      "Sundergarh": ["Bonai","Biramitrapur","Gurundia","Kutra","Lephripada","Rajgangpur","Rourkela","Sundergarh"]
    },
    "Punjab": {
      "Barnala": ["Barnala","Mehal Kalan","Sehna","Tapa"],
      "Faridkot": ["Faridkot","Jaitu","Kotkapura"],
      "Fatehgarh Sahib": ["Amloh","Bassi Pathana","Fatehgarh Sahib","Khamano","Morinda"],
      "Fazilka": ["Abohar","Fazilka","Jalalabad","Zira"],
      "Ferozepur": ["Ferozepur","Guru Harsahai","Jalalabad","Zira"],
      "Kapurthala": ["Dhilwan","Kapurthala","Phagwara","Sultanpur Lodhi"],
      "Malerkotla": ["Ahmedgarh","Malerkotla"],
      "Mansa": ["Budhlada","Mansa","Sardulgarh","Bhikhi"],
      "Moga": ["Baghapurana","Dharmkot","Moga","Nihal Singh Wala"],
      "Muktsar (Sri Muktsar Sahib)": ["Gidderbaha","Lambi","Malout","Muktsar"],
      "Nawanshahr (Shahid Bhagat Singh Nagar)": ["Balachaur","Banga","Nawanshahr"],
      "Pathankot": ["Dhar Kalan","Pathankot","Sujanpur"],
      "Rupnagar": ["Anandpur Sahib","Chamkaur Sahib","Morinda","Nurpur Bedi","Rupnagar"],
      "Sangrur": ["Dhuri","Lehra","Moonak","Sangrur","Sunam"],
      "Tarn Taran": ["Khem Karan","Patti","Tarn Taran"]
    },
    "Rajasthan": {
      "Banswara": ["Bagidora","Banswara","Ghatol","Kushalgarh","Sajjangarh"],
      "Baran": ["Anta","Atru","Baran","Chhabra","Chhipabarod","Shahabad"],
      "Barmer": ["Barmer","Baytu","Chohtan","Dhorimanna","Gudamalani","Pachpadra","Ramsar","Sheo"],
      "Bhilwara": ["Asind","Banera","Bhilwara","Jahazpur","Kotri","Mandal","Mandalgarh","Sahara","Shahpura"],
      "Bundi": ["Bundi","Hindoli","Indergarh","Keshoraipatan","Nainwa"],
      "Churu": ["Bidasar","Churu","Rajgarh","Ratangarh","Sadulpur","Sujangarh","Taranagar"],
      "Dausa": ["Bandikui","Baswa","Dausa","Lalsot","Mahwa","Sikandra"],
      "Dholpur": ["Badi","Baseri","Dholpur","Rajakhera","Sirmathura"],
      "Dungarpur": ["Aspur","Bichhiwara","Dungarpur","Sagwara","Simalwara"],
      "Hanumangarh": ["Bhadra","Hanumangarh","Nohar","Pilibanga","Rawatsar","Sangaria","Tibbi"],
      "Jalore": ["Ahore","Bhinmal","Jalore","Jaswantpura","Raniwara","Sanchore","Siwana"],
      "Jhalawar": ["Aklera","Bakani","Bhawani Mandi","Dag","Gangdhar","Jhalawar","Khanpur","Sunel"],
      "Jhunjhunu": ["Chirawa","Jhunjhunu","Khetri","Mandawa","Mukundgarh","Nawalgarh","Udaipurwati"],
      "Karauli": ["Hindaun","Karauli","Mandrayal","Nadoti","Sapotra","Todabhim"],
      "Nagaur": ["Degana","Didwana","Jayal","Khinvsar","Ladnun","Makrana","Merta","Mundwa","Nagaur","Parbatsar"],
      "Pali": ["Bali","Jaitaran","Khimsar","Marwar Junction","Pali","Rohat","Sojat","Sumerpur"],
      "Pratapgarh": ["Arnod","Chhoti Sadri","Dhariawad","Peepalkhunt","Pratapgarh"],
      "Rajsamand": ["Bhim","Deogarh","Khamnor","Kumbhalgarh","Nathdwara","Railmagra","Rajsamand"],
      "Sawai Madhopur": ["Bonli","Gangapur City","Khandar","Sawai Madhopur"],
      "Sirohi": ["Abu Road","Pindwara","Reodar","Sheoganj","Sirohi"],
      "Sri Ganganagar": ["Gharsana","Padampur","Raisinghnagar","Sri Ganganagar","Suratgarh","Vijaynagar"],
      "Tonk": ["Deoli","Malpura","Niwai","Peeplu","Todaraisingh","Tonk","Uniara"]
    },
    "Sikkim": {
      "East Sikkim": ["Gangtok","Pakyong","Rongli","Singtam"],
      "Gyalshing (West Sikkim)": ["Gyalshing","Kaluk","Rinchenpong","Soreng"],
      "Namchi (South Sikkim)": ["Jorethang","Namchi","Ravangla","Yangang"],
      "Pakyong (Southeast Sikkim)": ["Pakyong","Rhenock","Rongli"],
      "Soreng (Southwest Sikkim)": ["Soreng"],
      "North Sikkim": ["Chungthang","Lachen","Lachung","Mangan"]
    },
    "Telangana": {
      "Adilabad": ["Adilabad","Bazarhathnoor","Bela","Boath","Ichoda","Jainoor","Kaddam","Tamsi","Utnoor"],
      "Bhadradri Kothagudem": ["Aswaraopet","Bhadrachalam","Cherla","Chandrugonda","Julurpad","Kothagudem","Manuguru","Yellandu"],
      "Hanumakonda": ["Bhupalpally","Dharmasagar","Elkathurthy","Hanumakonda","Narsampet","Parkal","Wardhannapet"],
      "Jagtial": ["Dharmapuri","Gollapalli","Jagtial","Korutla","Medipalli","Raikal"],
      "Jangaon": ["Devaruppala","Ghanpur","Jangaon","Lingalaghanpur","Narmetta"],
      "Jayashankar Bhupalpally": ["Bhupalpally","Chityal","Kataram","Mahadevpur","Manthani"],
      "Jogulamba Gadwal": ["Alampur","Gadwal","Maldakal","Rajoli"],
      "Kamareddy": ["Banswada","Bichkunda","Domakonda","Kamareddy","Madnoor","Pitlam"],
      "Komaram Bheem Asifabad": ["Asifabad","Basar","Dasturabad","Sirpur"],
      "Mahabubabad": ["Dornakal","Gudur","Kesamudram","Kuravi","Mahabubabad","Narsimhulapet"],
      "Mancherial": ["Bellampalli","Bhimini","Chennur","Dandepalli","Jannaram","Mancherial","Naspur"],
      "Medak": ["Medak","Narsapur","Papannapet","Shankaranapalle","Toopran"],
      "Mulugu": ["Eturnagaram","Govindaraopet","Mangapet","Mulugu","Venkatapur"],
      "Nagarkurnool": ["Achampet","Amrabad","Bijinapally","Kollapur","Nagarkurnool"],
      "Narayanpet": ["Kosigi","Makthal","Marikal","Narayanpet"],
      "Nirmal": ["Bhainsa","Dilawarpur","Khanapur","Kubeer","Mamada","Nirmal"],
      "Peddapalli": ["Godavarikhani","Julapally","Manthani","Mutharam","Peddapalli","Ramagundam"],
      "Rajanna Sircilla": ["Boinpally","Cheriyal","Koheda","Mustabad","Sircilla","Yellareddipet"],
      "Sangareddy": ["Andol","Hathnoora","Jogipet","Kohir","Narayankhed","Nyalkal","Sangareddy","Zahirabad"],
      "Siddipet": ["Cherial","Dubbak","Gajwel","Husnabad","Siddipet","Thoguta"],
      "Suryapet": ["Chivvemla","Huzurnagar","Kodad","Mattampally","Suryapet","Thungathurthy"],
      "Vikarabad": ["Doma","Kodangal","Kulkacherla","Nawabpet","Pargi","Vikarabad"],
      "Wanaparthy": ["Atmakur","Gopalpet","Pebbair","Wanaparthy"],
      "Yadadri Bhuvanagiri": ["Alair","Bhuvanagiri","Choutuppal","Ramannapeta","Turkapally","Yadagirigutta"]
    },
    "Tripura": {
      "Dhalai": ["Ambassa","Gandacherra","Kamalpur","Longtarai Valley","Manu"],
      "Gomati": ["Amarpur","Gomati","Karbook","Silachari"],
      "Khowai": ["Khowai","Teliamura"],
      "North Tripura": ["Dharmanagar","Kanchanpur","Kumarghat","Panisagar"],
      "Sepahijala": ["Bishalgarh","Majlishpur","Melaghar","Sonamura"],
      "South Tripura": ["Belonia","Hrishyamukh","Jolaibari","Rajnagar","Sabroom","Satchand"],
      "Unakoti": ["Kailashahar","Kumarghat","Lefunga"],
      "West Tripura": ["Agartala","Bishalgarh","Dukli","Jirania","Mohanpur"]
    },
    "Uttar Pradesh": {
      "Aligarh": ["Atrauli","Iglas","Khair","Koil"],
      "Ambedkar Nagar": ["Akbarpur","Jalal Pur","Tanda"],
      "Amethi": ["Amethi","Gauriganj","Musafirkhana"],
      "Amroha": ["Amroha","Dhanaura","Hasanpur"],
      "Auraiya": ["Auraiya","Bidhuna","Dibiyapur"],
      "Ayodhya": ["Bikapur","Haveli","Milkipur","Sohawal"],
      "Azamgarh": ["Azamgarh","Lalganj","Mehnagar","Phulpur","Sagri"],
      "Baghpat": ["Baghpat","Khekra"],
      "Bahraich": ["Bahraich","Kaiserganj","Mahsi","Nawabganj","Payagpur"],
      "Ballia": ["Ballia","Bansdih","Rasra","Sikanderpur"],
      "Balrampur": ["Balrampur","Gaisari","Tulsipur","Utraula"],
      "Banda": ["Banda","Fatehpur","Mahua","Naraini","Tindwari"],
      "Barabanki": ["Barabanki","Fatehpur","Haidergarh","Nawabganj","Ram Sanehi Ghat"],
      "Bareilly": ["Aonla","Baheri","Bareilly","Faridpur","Nawabganj"],
      "Basti": ["Basti","Harraiya","Kaptanganj","Kudaraha"],
      "Bhadohi": ["Bhadohi","Gyanpur","Suriyawan"],
      "Bijnor": ["Bijnor","Chandpur","Dhampur","Kiratpur","Nagina","Najibabad","Nurpur"],
      "Budaun": ["Bilsi","Budaun","Dataganj","Gunnaur","Sahaswan","Wazirganj"],
      "Bulandshahr": ["Anupshahr","Bulandshahr","Dibai","Khurja","Siyana","Sikandrabad"],
      "Chandauli": ["Chakiya","Chandauli","Mughal Sarai","Sakaldiha"],
      "Chitrakoot": ["Chitrakoot","Karvi","Mau","Ramnagar"],
      "Deoria": ["Barhaj","Deoria","Rampur Karkhana","Rudrapur","Salempur"],
      "Etah": ["Aliganj","Etah","Jalesar","Marhera"],
      "Etawah": ["Bharthana","Etawah","Jaswantnagar"],
      "Farrukhabad": ["Fatehgarh","Kayamganj","Kaimganj"],
      "Fatehpur": ["Bindki","Fatehpur","Khaga","Teliyani"],
      "Firozabad": ["Firozabad","Jasrana","Shikohabad","Sirsaganj","Tundla"],
      "Ghazipur": ["Ghazipur","Jakhania","Muhammadabad","Saidpur","Zamania"],
      "Gonda": ["Colonelganj","Gonda","Katra Bazar","Mankapur","Nawabganj","Tarabganj"],
      "Hamirpur": ["Hamirpur","Maudaha","Muskara","Rath","Sarila"],
      "Hapur": ["Dhaulana","Garh Mukteshwar","Hapur"],
      "Hardoi": ["Bilgram","Hardoi","Sandila","Shahabad","Sawayajpur"],
      "Hathras": ["Hathras","Sadabad","Sasni"],
      "Jalaun": ["Jalaun","Konch","Orai","Rampura"],
      "Jaunpur": ["Jaunpur","Kerakat","Machhli Shahar","Mariahu","Sirkoni"],
      "Jhansi": ["Garautha","Jhansi","Moth","Mau-Ranipur"],
      "Kannauj": ["Chhibramau","Kannauj","Tirwa"],
      "Kanpur Dehat": ["Bhognipur","Derapur","Rasulabad","Sikandra"],
      "Kasganj": ["Amanpur","Kasganj","Patiyali","Soron"],
      "Kaushambi": ["Chail","Kaushambi","Manjhanpur","Sirathu"],
      "Lakhimpur Kheri": ["Dhaurhara","Gola Gokarnath","Kheri","Lakhimpur","Nighasan","Palia Kalan"],
      "Kushinagar": ["Hata","Kasia","Kushinagar","Padrauna","Ramkola"],
      "Lalitpur": ["Lalitpur","Medawara","Pali","Talbehat"],
      "Maharajganj": ["Maharajganj","Nautanwa","Nichlaul","Pharenda"],
      "Mahoba": ["Charkhari","Kabrai","Kulpahar","Mahoba"],
      "Mainpuri": ["Bhongaon","Karhal","Kishni","Mainpuri"],
      "Mau": ["Ghosi","Madhuban","Mau","Muhammadabad"],
      "Mirzapur": ["Chunar","Lalganj","Marihan","Mirzapur"],
      "Moradabad": ["Moradabad","Sambhal","Thakurdwara"],
      "Muzaffarnagar": ["Budhana","Jansath","Khatauli","Muzaffarnagar","Shahpur"],
      "Pilibhit": ["Bisalpur","Pilibhit","Puranpur"],
      "Pratapgarh": ["Kalakankar","Patti","Pratapgarh","Rampur Kunda"],
      "Rae Bareli": ["Dalmau","Lalganj","Maharajganj","Rae Bareli","Salon","Unchahar"],
      "Rampur": ["Milak","Rampur","Shahabad","Swar","Tanda"],
      "Saharanpur": ["Deoband","Rampur Maniharan","Saharanpur"],
      "Sambhal": ["Gunnaur","Sambhal"],
      "Sant Kabir Nagar": ["Khalilabad","Mehdawal"],
      "Shahjahanpur": ["Jalalabad","Khutar","Powayan","Shahjahanpur","Tilhar"],
      "Shamli": ["Kairana","Shamli","Thana Bhawan"],
      "Shrawasti": ["Bhinga","Ikauna","Sirsia"],
      "Siddharthnagar": ["Bansi","Dumariyaganj","Itwa","Naugarh","Shohratgarh"],
      "Sitapur": ["Hargaon","Laharpur","Mahmoodabad","Misrikh","Sitapur"],
      "Sonbhadra": ["Chopan","Dudhi","Ghorawal","Robertsganj"],
      "Sultanpur": ["Amethi","Kadipur","Lambhua","Sultanpur"],
      "Unnao": ["Bangarmau","Bhognipur","Purwa","Safipur","Unnao"]
    },
    "Uttarakhand": {
      "Bageshwar": ["Bageshwar","Kapkot","Garur"],
      "Champawat": ["Champawat","Lohaghat","Pati","Barakot"],
      "Pithoragarh": ["Dharchula","Didihat","Gangolihat","Munsiari","Pithoragarh"],
      "Rudraprayag": ["Augustmuni","Jakhnidhar","Rudraprayag","Ukhimath"],
      "Uttarkashi": ["Bhatwari","Chinyalisaur","Dunda","Mori","Naugaon","Purola","Uttarkashi"]
    },
    "West Bengal": {
      "Alipurduar": ["Alipurduar","Falakata","Kalchini","Kumargram","Madarihat"],
      "Bankura": ["Bankura","Barjora","Bishnupur","Khatra","Kotulpur","Raipur","Sonamukhi","Taldangra"],
      "Cooch Behar": ["Cooch Behar","Dinhata","Mathabhanga","Mekhligunj","Toofanganj"],
      "Dakshin Dinajpur": ["Balurghat","Buniadpur","Gangarampur","Harirampur","Kushmandi","Tapan"],
      "Darjeeling": ["Darjeeling","Jorebunglow","Kurseong","Mirik"],
      "Jalpaiguri": ["Dhupguri","Jalpaiguri","Mal","Maynaguri","Rajganj"],
      "Jhargram": ["Binpur","Gopiballavpur","Jhargram","Jamboni","Nayagram","Sankrail"],
      "Kalimpong": ["Gorubathan","Kalimpong","Lava"],
      "Malda": ["Chanchal","English Bazar","Gazole","Harishchandrapur","Kaliachak","Manikchak","Ratua"],
      "Paschim Medinipur": ["Chandrakona","Daspur","Debra","Ghatal","Medinipur","Pingla","Sabang","Salboni"],
      "Purba Medinipur": ["Contai","Egra","Haldia","Kanthi","Nandigram","Panskura","Ramnagar","Tamluk"],
      "Purulia": ["Barabazar","Manbazar","Purulia","Raghunathpur","Santuri"],
      "Uttar Dinajpur": ["Chopra","Hemtabad","Islampur","Itahar","Kaliyaganj","Karandighi","Raiganj"]
    },
    "Andaman & Nicobar Islands": {
      "Nicobar": ["Car Nicobar","Great Nicobar","Nancowry"],
      "North & Middle Andaman": ["Diglipur","Mayabunder","Rangat"],
      "South Andaman": ["Ferrargunj","Port Blair","Shoal Bay"]
    }
  };
  for (const [state, districts] of Object.entries(ext)) {
    if (!INDIA_TALUKS[state]) INDIA_TALUKS[state] = {};
    Object.assign(INDIA_TALUKS[state], districts);
  }
}());

const EXPERIENCE_OPTIONS = [
  { value: "discreet",    label: "Formal & Discreet",   desc: "Hinted at a 'fee' professionally",         icon: "🤝" },
  { value: "blunt",       label: "Open & Blunt",         desc: "Stated the amount matter-of-factly",       icon: "📋" },
  { value: "rude",        label: "Rude & Dismissive",    desc: "Refused to work until bribe was paid",     icon: "😤" },
  { value: "threatening", label: "Threatening",          desc: "Made threats or caused fear",              icon: "⚠️" },
  { value: "humiliating", label: "Humiliating",          desc: "Degraded, insulted, or publicly shamed",   icon: "🔴" }
];
