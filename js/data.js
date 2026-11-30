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

const PAYMENT_MODES = [
  "Cash (In Person)",
  "UPI — GPay / PhonePe / BHIM",
  "Bank Transfer (NEFT / RTGS / IMPS)",
  "Cheque / Demand Draft",
  "Gift or Kind (Non-monetary)",
  "Intermediary / Agent",
  "Other"
];

const EXPERIENCE_OPTIONS = [
  { value: "discreet",    label: "Formal & Discreet",   desc: "Hinted at a 'fee' professionally",         icon: "🤝" },
  { value: "blunt",       label: "Open & Blunt",         desc: "Stated the amount matter-of-factly",       icon: "📋" },
  { value: "rude",        label: "Rude & Dismissive",    desc: "Refused to work until bribe was paid",     icon: "😤" },
  { value: "threatening", label: "Threatening",          desc: "Made threats or caused fear",              icon: "⚠️" },
  { value: "humiliating", label: "Humiliating",          desc: "Degraded, insulted, or publicly shamed",   icon: "🔴" }
];
