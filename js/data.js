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

const EXPERIENCE_OPTIONS = [
  { value: "discreet",    label: "Formal & Discreet",   desc: "Hinted at a 'fee' professionally",         icon: "🤝" },
  { value: "blunt",       label: "Open & Blunt",         desc: "Stated the amount matter-of-factly",       icon: "📋" },
  { value: "rude",        label: "Rude & Dismissive",    desc: "Refused to work until bribe was paid",     icon: "😤" },
  { value: "threatening", label: "Threatening",          desc: "Made threats or caused fear",              icon: "⚠️" },
  { value: "humiliating", label: "Humiliating",          desc: "Degraded, insulted, or publicly shamed",   icon: "🔴" }
];
