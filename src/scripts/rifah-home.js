/* eslint-disable */
// @ts-nocheck
/* RIFAH homepage: 3D scene, state finder, events, stories and menu. */
import { INDIA } from "./rifah-india.js";
window.IMG = {
  award: "/rifah/award.webp",
  b0: "/rifah/b0.webp",
  b1: "/rifah/b1.webp",
  b2: "/rifah/b2.webp",
  b3: "/rifah/b3.webp",
  b4: "/rifah/b4.webp",
  b5: "/rifah/b5.webp",
  e0: "/rifah/e0.webp",
  e1: "/rifah/e1.webp",
  e2: "/rifah/e2.webp",
  e3: "/rifah/e3.webp",
  e4: "/rifah/e4.webp",
  e5: "/rifah/e5.webp",
  e6: "/rifah/e6.webp",
  hall: "/rifah/hall.webp",
  logo: "/rifah/logo.webp",
  p45: "/rifah/p45.webp",
  p46: "/rifah/p46.webp",
  p47: "/rifah/p47.webp",
  p48: "/rifah/p48.webp",
  p49: "/rifah/p49.webp",
  p50: "/rifah/p50.webp",
  p51: "/rifah/p51.webp",
  p52: "/rifah/p52.webp",
  p53: "/rifah/p53.webp",
  p54: "/rifah/p54.webp",
  p55: "/rifah/p55.webp",
  p56: "/rifah/p56.webp",
  p57: "/rifah/p57.webp",
  p58: "/rifah/p58.webp",
  p59: "/rifah/p59.webp",
  p60: "/rifah/p60.webp",
  p61: "/rifah/p61.webp",
  p62: "/rifah/p62.webp",
  p63: "/rifah/p63.webp",
  p64: "/rifah/p64.webp",
  p65: "/rifah/p65.webp",
  p66: "/rifah/p66.webp",
  p67: "/rifah/p67.webp",
  p68: "/rifah/p68.webp",
  p69: "/rifah/p69.webp",
  p70: "/rifah/p70.webp",
  p71: "/rifah/p71.webp",
  p72: "/rifah/p72.webp",
  p73: "/rifah/p73.webp",
  p74: "/rifah/p74.webp",
  p75: "/rifah/p75.webp",
  p76: "/rifah/p76.webp",
  p77: "/rifah/p77.webp",
  p78: "/rifah/p78.webp",
  p79: "/rifah/p79.webp",
  present: "/rifah/present.webp",
  s_bihar: "/rifah/s_bihar.webp",
  s_chhattisgarh: "/rifah/s_chhattisgarh.webp",
  s_delhi: "/rifah/s_delhi.webp",
  s_goa: "/rifah/s_goa.webp",
  s_gujarat: "/rifah/s_gujarat.webp",
  s_karnataka: "/rifah/s_karnataka.webp",
  s_maharashtra: "/rifah/s_maharashtra.webp",
  s_mp: "/rifah/s_mp.webp",
  s_punjab: "/rifah/s_punjab.webp",
  s_rajasthan: "/rifah/s_rajasthan.webp",
  s_tamil_nadu: "/rifah/s_tamil_nadu.webp",
  s_telangana: "/rifah/s_telangana.webp",
  s_up_east: "/rifah/s_up_east.webp",
  s_up_west: "/rifah/s_up_west.webp",
  s_uttarakhand: "/rifah/s_uttarakhand.webp",
  s_west_bengal: "/rifah/s_west_bengal.webp",
  stock: "/rifah/stock.webp",
  support: "/rifah/support.webp",
  tumkur: "/rifah/tumkur.webp",
  turkey: "/rifah/turkey.webp",
  women: "/rifah/women.webp",
  faces: "/rifah/faces.webp",
};
{
  const C = [
      {
        k: "bihar",
        n: "Bihar",
        c: [
          ["Bhagalpur", "/states/bihar/bhagalpur", 25.24, 86.98],
          ["Kishanganj", "/states/bihar/kishanganj", 26.1, 87.95],
          ["Madhubani", "/states/bihar/madhubani", 26.35, 86.07],
          ["Muzaffarpur", "/states/bihar/muzaffarpur", 26.12, 85.39],
          ["Patna", "/states/bihar/patna", 25.59, 85.14],
          ["Saharsa", "/states/bihar/saharsa", 25.88, 86.6],
          ["Samastipur", "/states/bihar/samastipur", 25.86, 85.78],
        ],
        t: ["7903838622", "7903838622", "info@rifah.org", ""],
      },
      {
        k: "chhattisgarh",
        n: "Chhattisgarh",
        c: [["Raipur", "/states/chhattisgarh/raipur", 21.25, 81.63]],
        t: ["8823873632", "8823873632", "info@rifah.org", ""],
      },
      {
        k: "delhi",
        n: "Delhi",
        c: [
          ["Central Delhi", "/states/delhi/central-delhi", 28.66, 77.23],
          ["Daryaganj", "/states/delhi/daryaganj", 28.64, 77.24],
          ["Delhi", "/states/delhi/delhi", 28.65, 77.2],
          ["East Delhi", "/states/delhi/east-delhi", 28.63, 77.3],
          ["Ghaziabad", "/states/delhi/ghaziabad", 28.67, 77.44],
          ["Ghonda", "/states/delhi/ghonda", 28.69, 77.27],
          ["Jaitpur", "/states/delhi/jaitpur", 28.5, 77.32],
          ["New Delhi", "/states/delhi/new-delhi", 28.6, 77.21],
          ["New Seema Puri", "/states/delhi/new-seema-puri", 28.69, 77.32],
          ["North Delhi", "/states/delhi/north-delhi", 28.75, 77.15],
          ["North East Delhi", "/states/delhi/north-east-delhi", 28.71, 77.27],
          ["North West Delhi", "/states/delhi/north-west-delhi", 28.72, 77.08],
          ["Rajouri Garden", "/states/delhi/rajouri-garden", 28.65, 77.12],
          ["Shahdara", "/states/delhi/shahdara", 28.67, 77.29],
          ["South Delhi", "/states/delhi/south-delhi", 28.52, 77.2],
          ["South East Delhi", "/states/delhi/south-east-delhi", 28.55, 77.26],
          ["South West Delhi", "/states/delhi/south-west-delhi", 28.56, 77.02],
          ["Vikas Nagar", "/states/delhi/vikas-nagar", 28.64, 77.03],
          ["West Delhi", "/states/delhi/west-delhi", 28.66, 77.08],
        ],
        t: ["9810943289", "9810943289", "rifah.delhi@gmail.com", ""],
      },
      {
        k: "goa",
        n: "Goa",
        c: [
          ["Bardez", "/states/goa/bardez", 15.57, 73.8],
          ["Cuncolim", "/states/goa/cuncolim", 15.18, 73.99],
          ["Curtorim", "/states/goa/curtorim", 15.28, 74.03],
          ["Mapusa", "/states/goa/mapusa", 15.59, 73.81],
          ["Margao", "/states/goa/margao", 15.27, 73.96],
          ["Panjim", "/states/goa/panjim", 15.49, 73.83],
          ["South Goa", "/states/goa/south-goa", 15.2, 74.07],
          ["Vasco", "/states/goa/vasco", 15.4, 73.81],
        ],
        t: ["9665844049", "9665844049", "office@rifah.org", ""],
      },
      {
        k: "gujarat",
        n: "Gujarat",
        c: [
          ["Ahmedabad", "/states/gujarat/ahmedabad", 23.02, 72.57],
          ["Anand", "/states/gujarat/anand", 22.56, 72.95],
          ["Bharuch", "/states/gujarat/bharuch", 21.7, 72.98],
          ["Bhavnagar", "/states/gujarat/bhavnagar", 21.76, 72.15],
          ["Bodeli", "/states/gujarat/bodeli", 22.27, 73.72],
          ["Dholka", "/states/gujarat/dholka", 22.73, 72.44],
          ["Gadu", "/states/gujarat/gadu", 21.12, 70.27],
          ["Godhra", "/states/gujarat/godhra", 22.78, 73.61],
          ["Himatnagar", "/states/gujarat/himatnagar", 23.6, 72.96],
          ["Junagadh", "/node/223", 21.52, 70.46],
          ["Kuha", "/states/gujarat/kuha", 23.0, 72.77],
          ["Kutch", "/states/gujarat/kutch", 23.25, 69.67],
          ["Mahisagar", "/states/gujarat/mahisagar", 23.13, 73.61],
          ["Mehsana", "/states/gujarat/mehsana", 23.6, 72.37],
          ["Modasa", "/states/gujarat/modasa", 23.46, 73.3],
          ["Rajkot", "/node/225", 22.3, 70.8],
          ["Riverfront", "/states/gujarat/riverfront", 23.03, 72.57],
          ["Roorkee", "/states/gujarat/roorkee", 29.87, 77.89, 1],
          ["Sabarkantha", "/states/gujarat/sabarkantha", 23.85, 73.05],
          ["Surat", "/node/222", 21.17, 72.83],
          ["Vadodara", "/states/gujarat/vadodara", 22.31, 73.18],
          ["Vapi", "/node/224", 20.37, 72.91],
        ],
        t: ["9974158898", "9974158898", "gujarat@rifah.org", ""],
      },
      {
        k: "karnataka",
        n: "Karnataka",
        c: [
          ["Arehalli", "/states/karnataka/arehalli", 13.03, 75.82],
          ["Bagalkot", "/states/karnataka/bagalkot", 16.18, 75.7],
          ["Ballari", "/states/karnataka/ballari", 15.14, 76.92],
          ["Bantwal", "/states/karnataka/bantwal", 12.89, 75.03],
          ["Baswakalyan", "/states/karnataka/baswakalyan", 17.87, 76.95],
          ["Belgaum", "/states/karnataka/belgaum", 15.85, 74.5],
          ["Belgavi", "/states/karnataka/belgavi", 15.85, 74.5],
          ["Bellari", "/states/karnataka/bellari", 15.14, 76.92],
          ["Bengaluru", "/states/karnataka/bengaluru", 12.97, 77.59],
          ["Bidar", "/states/karnataka/bidar", 17.91, 77.52],
          ["Bijapur", "/states/karnataka/bijapur", 16.83, 75.71],
          ["Chikamagalore", "/states/karnataka/chikamagalore", 13.32, 75.77],
          ["Chitradurga", "/states/karnataka/chitradurga", 14.23, 76.4],
          [
            "Dakshina Kannada",
            "/states/karnataka/dakshina-kannada",
            12.84,
            75.25,
          ],
          ["Davanagere", "/states/karnataka/davanagere", 14.46, 75.92],
          ["Dharwad", "/states/karnataka/dharwad", 15.46, 75.01],
          ["Gadag", "/states/karnataka/gadag", 15.43, 75.63],
          ["Gangavathi", "/states/karnataka/gangavathi", 15.43, 76.53],
          ["Gulbarga", "/states/karnataka/gulbarga", 17.33, 76.83],
          ["Harihar", "/states/karnataka/harihar", 14.51, 75.81],
          ["Hassan", "/states/karnataka/hassan", 13.0, 76.1],
          ["Haveri", "/states/karnataka/haveri", 14.79, 75.4],
          ["Hosapete", "/states/karnataka/hosapete", 15.27, 76.39],
          ["Hubli", "/states/karnataka/hubli", 15.36, 75.12],
          ["Humnabad", "/states/karnataka/humnabad", 17.77, 77.12],
          ["Ilkal", "/states/karnataka/ilkal", 15.96, 76.11],
          ["Kalaburgi", "/states/karnataka/kalaburgi", 17.33, 76.83],
          ["Kodagu", "/states/karnataka/kodagu", 12.42, 75.74],
          ["Kolar", "/states/karnataka/kolar", 13.14, 78.13],
          ["Koppal", "/node/226", 15.35, 76.15],
          ["Mandya", "/states/karnataka/mandya", 12.52, 76.9],
          ["Mangalore", "/states/karnataka/mangalore", 12.91, 74.86],
          ["Mysore", "/states/karnataka/mysore", 12.3, 76.64],
          ["Nanganallur", "/states/karnataka/nanganallur", 12.98, 80.19, 1],
          ["Raichur", "/states/karnataka/raichur", 16.2, 77.36],
          ["Ramanagara", "/states/karnataka/ramanagara", 12.72, 77.28],
          ["Sakleshpura", "/states/karnataka/sakleshpura", 12.94, 75.79],
          ["Shivamogga", "/states/karnataka/shivamogga", 13.93, 75.57],
          ["Tumkur", "/states/karnataka/tumkur", 13.34, 77.1],
          ["Udupi", "/states/karnataka/udupi", 13.34, 74.75],
          ["Vijayapura", "/states/karnataka/vijayapura", 16.83, 75.71],
          ["Virajpet", "/states/karnataka/virajpet", 12.2, 75.8],
          ["Yadgir", "/states/karnataka/yadgir", 16.77, 77.14],
        ],
        t: ["9980341410", "9980341410", "karnataka@rifah.org", ""],
      },
      {
        k: "mp",
        n: "MP",
        c: [
          ["Bhopal", "/states/mp/bhopal", 23.26, 77.41],
          ["Gwalior", "/states/mp/gwalior", 26.22, 78.18],
          ["Harda", "/states/mp/harda", 22.34, 77.1],
          ["Indore", "/states/mp/indore", 22.72, 75.86],
          ["Jabalpur", "/states/mp/jabalpur", 23.18, 79.95],
          ["Ratlam", "/states/mp/ratlam", 23.33, 75.04],
          ["Satna", "/states/mp/satna", 24.58, 80.83],
          ["Ujjain", "/states/mp/ujjain", 23.18, 75.78],
        ],
        t: ["98935 54600", "9893554600", "rifah.mp@gmail.com", ""],
      },
      {
        k: "maharashtra",
        n: "Maharashtra",
        c: [
          ["Achalpur City", "/states/maharashtra/achalpur-city", 21.26, 77.51],
          ["Ahmednagar", "/states/maharashtra/ahmednagar", 19.09, 74.74],
          ["Akola", "/states/maharashtra/akola", 20.71, 77.0],
          ["Amravati", "/states/maharashtra/amravati", 20.94, 77.78],
          ["Andheri West", "/states/maharashtra/andheri-west", 19.13, 72.83],
          ["Aurangabad", "/states/maharashtra/aurangabad", 19.88, 75.34],
          ["Ballarpur", "/states/maharashtra/ballarpur", 19.85, 79.35],
          ["Beed", "/states/maharashtra/beed", 18.99, 75.76],
          ["Bhadgaon", "/states/maharashtra/bhadgaon", 20.64, 75.23],
          ["Bhiwandi", "/states/maharashtra/bhiwandi", 19.3, 73.06],
          ["Buldana", "/states/maharashtra/buldana", 20.53, 76.18],
          ["Chandrapur", "/states/maharashtra/chandrapur", 19.96, 79.3],
          ["Dhule", "/states/maharashtra/dhule", 20.9, 74.77],
          ["Gadchiroli", "/states/maharashtra/gadchiroli", 20.18, 80.0],
          ["Hingoli", "/states/maharashtra/hingoli", 19.72, 77.15],
          ["Jalgaon", "/states/maharashtra/jalgaon", 21.01, 75.56],
          ["Jalna", "/states/maharashtra/jalna", 19.84, 75.88],
          ["Kalyan", "/node/227", 19.24, 73.13],
          ["Kannad", "/states/maharashtra/kannad", 20.26, 75.14],
          ["Karad", "/states/maharashtra/karad", 17.29, 74.18],
          ["Khamgaon", "/states/maharashtra/khamgaon", 20.71, 76.57],
          ["Kolhapur", "/states/maharashtra/kolhapur", 16.7, 74.24],
          ["Kondhwa", "/states/maharashtra/kondhwa", 18.47, 73.89],
          ["Latur", "/states/maharashtra/latur", 18.4, 76.57],
          ["Majalgaon", "/states/maharashtra/majalgaon", 19.16, 76.21],
          ["Mumbai", "/states/maharashtra/mumbai", 19.08, 72.88],
          ["Mumbra", "/states/maharashtra/mumbra", 19.18, 73.02],
          ["Nagpur", "/states/maharashtra/nagpur", 21.15, 79.09],
          ["Nalasopara", "/states/maharashtra/nalasopara", 19.42, 72.82],
          ["Nanded", "/states/maharashtra/nanded", 19.15, 77.31],
          ["Nandura", "/states/maharashtra/nandura", 20.83, 76.46],
          ["Nashik", "/states/maharashtra/nashik", 20.0, 73.79],
          ["Navi Mumbai", "/states/maharashtra/navi-mumbai", 19.03, 73.03],
          ["Osmanabad", "/states/maharashtra/osmanabad", 18.19, 76.04],
          ["Pachora", "/states/maharashtra/pachora", 20.66, 75.35],
          ["Parbhani", "/states/maharashtra/parbhani", 19.27, 76.77],
          ["Parli", "/states/maharashtra/parli", 18.85, 76.53],
          ["Pathardi", "/states/maharashtra/pathardi", 19.17, 75.18],
          ["PCMC", "/states/maharashtra/pcmc", 18.63, 73.8],
          ["Pune", "/states/maharashtra/pune", 18.52, 73.86],
          ["Raigarh", "/states/maharashtra/raigarh", 18.52, 73.18],
          ["Sangli", "/states/maharashtra/sangli", 16.85, 74.58],
          ["Satara", "/states/maharashtra/satara", 17.68, 74.0],
          ["Solapur", "/states/maharashtra/solapur", 17.66, 75.91],
          ["Thane City", "/states/maharashtra/thane-city", 19.2, 72.97],
          ["Udgir", "/states/maharashtra/udgir", 18.39, 77.12],
          ["Vasai", "/states/maharashtra/vasai", 19.39, 72.84],
          ["Vashim", "/states/maharashtra/vashim", 20.11, 77.13],
          ["Yavatmal", "/states/maharashtra/yavatmal", 20.39, 78.12],
        ],
        t: [
          "+91 9594776633",
          "+919594776633",
          "maha@rifah.org",
          "Flat No. 4 C & D, 1st Floor, Plot No. 96, 77C, Hamid Building, Hafiz Ali Bahadur Khan Marg, Mominpura, Jacob Circle, Byculla West, Mumbai – 400011 Maharashtra",
        ],
      },
      {
        k: "punjab",
        n: "Punjab",
        c: [
          ["Amritsar", "/states/punjab/amritsar", 31.63, 74.87],
          ["Ludhiana", "/states/punjab/ludhiana", 30.9, 75.86],
          ["Malerkotla", "/states/punjab/malerkotla", 30.53, 75.88],
        ],
        t: ["9815358914", "9815358914", "punjab@rifah.org", ""],
      },
      {
        k: "rajasthan",
        n: "Rajasthan",
        c: [
          ["Ajmer", "/states/rajasthan/ajmer", 26.45, 74.64],
          ["Baran", "/states/rajasthan/baran", 25.1, 76.51],
          ["Jaipur", "/states/rajasthan/jaipur", 26.91, 75.79],
          ["Jhunjhunu", "/states/rajasthan/jhunjhunu", 28.13, 75.4],
          ["Jodhpur", "/states/rajasthan/jodhpur", 26.24, 73.02],
          ["Kota", "/states/rajasthan/kota", 25.21, 75.86],
          ["Mangrol", "/states/rajasthan/mangrol", 25.33, 76.51],
          ["Pali", "/states/rajasthan/pali", 25.77, 73.32],
          ["Sawai Madhopur", "/states/rajasthan/sawai-madhopur", 26.02, 76.35],
          ["Sikar", "/states/rajasthan/sikar", 27.61, 75.14],
        ],
        t: [
          "9314503751, 0141-02360097",
          "9314503751",
          "rajasthan@rifah.org",
          "Near Nana Ji ki Haweli M.D. Road Adarsh Nagar Jaipur Rajasthan",
        ],
      },
      {
        k: "tamil-nadu",
        n: "Tamil Nadu",
        c: [
          ["Adambakkam", "/node/228", 12.99, 80.2],
          ["Chennai", "/states/tamil-nadu/chennai", 13.08, 80.27],
          ["Coimbatore", "/states/tamil-nadu/coimbatore", 11.02, 76.96],
          ["Dindigul", "/states/tamil-nadu/dindigul", 10.37, 77.98],
          ["Erode", "/states/tamil-nadu/erode", 11.34, 77.72],
          ["Kadayanallur", "/states/tamil-nadu/kadayanallur", 9.08, 77.35],
          ["Kallakurichi", "/states/tamil-nadu/kallakurichi", 11.74, 78.96],
          ["Krishnagiri", "/states/tamil-nadu/krishnagiri", 12.52, 78.21],
          ["Kumbakonam", "/node/232", 10.96, 79.38],
          ["Madurai", "/states/tamil-nadu/madurai", 9.93, 78.12],
          ["Mela Valuthoor", "/states/tamil-nadu/mela-valuthoor", 10.9, 79.23],
          ["Nagercoil", "/states/tamil-nadu/nagercoil", 8.18, 77.43],
          ["Periapet", "/states/tamil-nadu/periapet", 13.09, 80.26],
          ["Pudukkottai", "/states/tamil-nadu/pudukkottai", 10.38, 78.82],
          ["Ranipet", "/states/tamil-nadu/ranipet", 12.93, 79.33],
          ["Thanjavur", "/states/tamil-nadu/thanjavur", 10.79, 79.14],
          ["Theni", "/node/229", 10.01, 77.48],
          ["Thiruppatoor", "/node/230", 12.5, 78.57],
          [
            "Tiruchirappalli",
            "/states/tamil-nadu/tiruchirappalli",
            10.79,
            78.7,
          ],
          ["Tirunelveli", "/states/tamil-nadu/tirunelveli", 8.71, 77.76],
          ["Tiruppur", "/states/tamil-nadu/tiruppur", 11.11, 77.34],
          ["Trichy", "/states/tamil-nadu/trichy", 10.79, 78.7],
          ["Triplicane", "/states/tamil-nadu/triplicane", 13.06, 80.28],
          ["Vaniyambadi", "/states/tamil-nadu/vaniyambadi", 12.68, 78.62],
          ["Vellore", "/states/tamil-nadu/vellore", 12.92, 79.13],
          ["Virudhunagar", "/states/tamil-nadu/virudhunagar", 9.57, 77.96],
        ],
        t: [
          "9444643346",
          "9444643346",
          "office@rifah.org",
          "Flat No. 4 C & D, 1st Floor, Plot No. 96, 77C, Hamid Building, Hafiz Ali Bahadur Khan",
        ],
      },
      {
        k: "telangana",
        n: "Telangana",
        c: [
          ["Hyderabad", "/states/telangana/hyderabad", 17.39, 78.49],
          ["Karimnagar", "/states/telangana/karimnagar", 18.44, 79.13],
          ["Mahbubnagar", "/states/telangana/mahbubnagar", 16.74, 78.0],
          ["Malakpet Old", "/states/telangana/malakpet-old", 17.37, 78.5],
          ["Malkajgiri", "/states/telangana/malkajgiri", 17.45, 78.53],
          ["Mancherial", "/states/telangana/mancherial", 18.87, 79.44],
          ["Nirmal", "/states/telangana/nirmal", 19.1, 78.34],
          ["Nizamabad", "/states/telangana/nizamabad", 18.67, 78.09],
          ["Rajendra Nagar", "/states/telangana/rajendra-nagar", 17.32, 78.4],
          ["Rangareddy", "/states/telangana/rangareddy", 17.25, 78.3],
          ["Sangareddy", "/states/telangana/sangareddy", 17.62, 78.08],
          ["Shamshabad", "/states/telangana/shamshabad", 17.26, 78.4],
          ["Tandur", "/states/telangana/tandur", 17.26, 77.59],
          ["Warangal", "/states/telangana/warangal", 17.97, 79.59],
        ],
        t: [
          "8801538399",
          "8801538399",
          "office@rifah.org",
          "Flat No. 01, GF2-5-29/E, Meraj Residency, Pillar# 195, Adjacent To D-Mart, Rajendarnagar, Upparpally, Hyderabad:-500048 Telangana",
        ],
      },
      {
        k: "up-east",
        n: "UP East",
        c: [
          ["Allahabad", "/states/up-east/allahabad", 25.44, 81.85],
          ["Barabanki", "/states/up-east/barabanki", 26.93, 81.19],
          ["Gonda", "/states/up-east/gonda", 27.13, 81.97],
          ["Jaunpur", "/states/up-east/jaunpur", 25.75, 82.68],
          ["Kanpur", "/states/up-east/kanpur", 26.45, 80.33],
          ["Lucknow", "/states/up-east/lucknow", 26.85, 80.95],
          ["Mirzapur", "/states/up-east/mirzapur", 25.15, 82.57],
          ["Noida", "/states/up-east/noida", 28.54, 77.39],
          ["Sultanpur", "/states/up-east/sultanpur", 26.26, 82.07],
          ["Varanasi", "/states/up-east/varanasi", 25.32, 82.97],
        ],
        t: ["9839967837", "9839967837", "rifah.upe@gmail.com", ""],
      },
      {
        k: "up-west",
        n: "UP West",
        c: [
          ["Aligarh", "/states/up-west/aligarh", 27.88, 78.08],
          ["Bareilly", "/states/up-west/bareilly", 28.37, 79.43],
          ["Etawah", "/states/up-west/etawah", 26.78, 79.02],
          ["Farrukhabad", "/states/up-west/farrukhabad", 27.39, 79.58],
          ["Firozabad", "/states/up-west/firozabad", 27.15, 78.4],
          ["Kurawali", "/states/up-west/kurawali", 27.4, 78.98],
          ["Meerut", "/states/up-west/meerut", 28.98, 77.71],
          ["Moradabad", "/states/up-west/moradabad", 28.84, 78.77],
          ["Nagina", "/states/up-west/nagina", 29.44, 78.44],
          ["Noida", "/states/up-west/noida", 28.54, 77.39],
          ["Rampur", "/states/up-west/rampur", 28.81, 79.03],
          ["Sambhal", "/states/up-west/sambhal", 28.59, 78.57],
        ],
        t: ["9997546875", "9997546875", "office@rifah.org", ""],
      },
      {
        k: "uttarakhand",
        n: "Uttarakhand",
        c: [["Haldwani", "/states/uttarakhand/haldwani", 29.22, 79.51]],
        t: [
          "81928 07777",
          "8192807777",
          "office@rifah.org",
          "Haldwani, Uttarakhand",
        ],
      },
      {
        k: "west-bengal",
        n: "West Bengal",
        c: [
          [
            "24 Parghana North",
            "/states/west-bengal/24-parghana-north",
            22.72,
            88.48,
          ],
          [
            "24 Parghana South",
            "/states/west-bengal/24-parghana-south",
            22.35,
            88.43,
          ],
          ["Howrah", "/states/west-bengal/howrah", 22.59, 88.31],
          ["Joka", "/states/west-bengal/joka", 22.45, 88.3],
          ["Kolkata", "/states/west-bengal/kolkata", 22.57, 88.36],
          ["Malda", "/states/west-bengal/malda", 25.01, 88.14],
          ["Murshidabad", "/states/west-bengal/murshidabad", 24.18, 88.27],
          ["Uluberia", "/states/west-bengal/uluberia", 22.47, 88.1],
        ],
        t: ["7999406884", "7999406884", "office@rifah.org", ""],
      },
    ],
    S = [
      {
        i: "45",
        n: "M H S Dabhoiwala",
        b: "DAWLA GLOBAL, Vadodra Gujarat",
        t: [
          "We joined the Rifah Chamber of Commerce, Vadodara, in September and have had a very positive experience so far.",
          "We have attended three Vadodara Rifah meetings, through which we received 7 business leads, out of which 1 lead has successfully converted into a confirmed order of a substantial value from Dolphin Enterprises, Vadodara. Alhamdulillah.",
          "We sincerely appreciate the platform, networking opportunities, and support provided by Rifah Chamber. It has been a valuable experience for us, helping us build new business connections and explore growth opportunities.",
          "Looking forward to more meaningful interactions, stronger business relationships, and mutual growth.",
          "Thank you, Rifah Chamber of Commerce.",
          "DAWLA GLOBAL",
          "Vadodara Gujarat",
        ],
      },
      {
        i: "46",
        n: "Mr. Mohammed Arifuddin",
        b: "Maisan Soft Technologies Pvt Ltd",
        t: [
          "Being a proud member of Rifah Chamber of Commerce & Industry, we at Maisan Soft Technologies Pvt. Ltd. have received great business opportunities, valuable connections, and strong networking support. We got Collaboration Opportunities also. Rifah has truly helped us grow and expand our reach. We are grateful to be part of such a vibrant business community",
        ],
      },
      {
        i: "47",
        n: "Mufeez Ahamed",
        b: "Heera solutions",
        t: [
          "It was a great experience working with Rifah Chamber of Commerce and Industry as a Founder & Council Member of Davanagere Chapter. I had the opportunity to serve as Membership Drive Secretary under the valuable guidance of Syed Mumtaz Mansoori sab. This platform is truly excellent for networking, business growth, and community building. Through RIFAH, I gained many valuable connections, collaborations, and learning opportunities. Thank you to Rifah Chamber of Commerce and Industry for creating such a positive and supportive platform for entrepreneurs and professionals.",
        ],
      },
      {
        i: "48",
        n: "Aqueeb",
        b: "Founder, AZ Studio",
        t: [
          "Pichle saal bhar mein Rifah ke network se roughly 30-35 hazar ka kaam mil chuka hai mujhe. Amount se zyada important yeh hai ki jo clients mile, unme se kaafi log wapas aaye, aur unhone apne jaan-pehchaan walon ko bhi mera naam bataya. Yeh trust waise hi nahi banta, time lagta hai.",
          "Bas itna kehna chahta hoon — agar aap bhi business karte hain aur ek aisa circle dhoondh rahe hain jahan log ek dusre ko neeche khinchne ke bajaye upar uthane ki koshish karte hain, to Rifah join karke dekhiye. Sirf apne liye faayde ki baat nahi hai yeh, doosron ki taraqqi mein hissa daalna bhi ek tarah ka Sadaqah-e-Jariyah hai — chhota sa contribution hi sahi.",
          "Milte hain kisi meeting mein, Insha Allah.",
        ],
      },
      {
        i: "49",
        n: "Mr. M Bilal Amla Rahimi",
        b: "Favourite exim",
        t: [
          "I am honored to be a member of Rifah Chamber of Commerce and Industry, which provides a valuable platform for ethical business growth, networking, and collaboration.",
        ],
      },
      {
        i: "50",
        n: "Afroz Haider",
        b: "Director, Lotus Pharmaceuticals, Mumbai",
        t: [
          "We Lotus Pharmaceuticals, are growing as a company by approximately 10% in sales year on year.",
          "As far as referrals from Rifah is concerned, we are satisfied for developing an ecosystem of business İn community and society.",
          "Direct business relationships and connections are rare in my field due to less presence in pharmaceutical wholesale business and we cater to the wholesale market for our business distribution in all India basis.",
          "We are getting very compassionate responses from business owners from Rifah Alhamdulillah.",
        ],
      },
      {
        i: "51",
        n: "Mr. Noorahmed Hosamani",
        b: "Construction and Development",
        t: [
          "Rifah provided me the best collaboration resulting in formation of a new company along with two of Rifah brothers. I have been in Rifah since two years and I am more than happy to say that I have the best experience with the members in exchanging the business.",
        ],
      },
      {
        i: "52",
        n: "Mr. Raashid Sherif",
        b: "Rehbar Financial Services",
        t: [
          "Rifah Chamber of Commerce is one of the most active chambers of commerce that we have been associated with. Rifah is growing rapidly and allows access to a large network of like-minded entrepreneurs who are looking to grow together.",
        ],
      },
      {
        i: "53",
        n: "Mr. Mohammed Valliulla",
        b: "Karnataka Electric Corporation",
        t: [
          "Four years ago, I had only a blurred vision of how I could showcase my business and my community’s businesses across India. Alhamdulillah, by the grace of Almighty Allah, our dua was suddenly accepted. He sent RCCI as an answer to that dua. Today, I am a proud member of RCCI and serving as the District President of the Mysore Sultan Chapter.",
        ],
      },
      {
        i: "54",
        n: "Mr. Yasir Kandoi",
        b: "Nujum Industries Pvt Ltd (Nujum Solar)",
        t: [
          "In Rifah, I learned that true success comes from giving. When we give, Allah blesses us with more. This platform has strengthened both my business and my network.",
        ],
      },
      {
        i: "55",
        n: "Mr. Noor Ahmed Tadsad",
        b: "Byadgi Spices Enterprises",
        t: [
          "Rifah Chamber of Commerce is truly a great platform for entrepreneurs who want to grow with Islamic business ethics. Through the delegations and meetings organized across different countries, I had the opportunity to connect with entrepreneurs worldwide. It has been an excellent way to meet suppliers and buyers face-to-face and build genuine business relationships. Alhamdulillah, I have gained much more than expected from this platform – both in terms of growth and meaningful connections.",
        ],
      },
      {
        i: "56",
        n: "Mr. Sk Masihur Rahaman",
        b: "Modan (M.R)wood Supplies and Furniture",
        t: [
          "Alhamdulillah, after joining the Rifah Chamber of Commerce and Industry, I learned a lot about business and received help from many people.",
        ],
      },
      {
        i: "57",
        n: "Mr. Salman betageri",
        b: "Naptune Engineers",
        t: [
          "I am truly honored to be associated with Rifah Chamber of Commerce and Industry. It is a dynamic and supportive business organization that provides valuable opportunities for networking, growth, and collaboration. Their dedication to empowering entrepreneurs and promoting ethical business practices has been a great source of inspiration. Through Rifah, I have connected with like-minded professionals, gained knowledge, and found strong encouragement to grow my business. I deeply appreciate their vision and commitment towards building a stronger business community.",
        ],
      },
      {
        i: "58",
        n: "Mr. Umer Jaffar",
        b: "Techcapital",
        t: [
          "Being a part of Rifah chamber of commerce and industry has been truly enriching experience for me rifah is not just a chamber of commerce but a family constantly inspires guides and empower entrepreneurs to grow with values and vision the opportunies knowledge sharing and genuine support I have received here have played a significant role shaping my journey as an entrepreneur what makes rifah stands out is the spirit and unity of brotherhood and the deep commitment to uplift the every member I feel truly grateful and honored and blessed to be associated with such a noble platform that is working tirelessly for the. Progress of the business community and society at large",
        ],
      },
      {
        i: "59",
        n: "Mr. Siraaj Sait",
        b: "Sait Exim Company",
        t: [
          "Rifah Chambers offers valuable insights into the industry and provides an excellent platform to be part of a business network. While the network may not be extensively utilized at present, it holds significant potential for the future. Being associated with a credible business group like Rifah is always an advantage",
        ],
      },
      {
        i: "60",
        n: "Mr. Mohammed Abdul Hafeez",
        b: "Zumaimpex",
        t: [
          "I, Mohammed Abdul Hafeez, on behalf of ZUMAIMPEX, Telangana, am delighted to be a member of the RIFAH Chamber of Commerce and Industry. Our experience with RIFAH has been very positive, as it has given us valuable business networking opportunities, exposure to new markets, and a supportive platform to grow ethically and sustainably. We truly appreciate the guidance and collaborative spirit of the chamber.",
        ],
      },
      {
        i: "61",
        n: "Mr. Syed Ikramulla",
        b: "Deep Transformation Coach, Motivational Speaker & Trainer.",
        t: [
          "Networking is considered old-fashioned compared to other means of promoting business. In reality, it is the future of business development. In the modern world, we find ‘Trust”. RCCI is a platform where trust is built, and business grows through genuine connections.",
          "I am a member of RCCI since its inception. I have experienced this platform from close quarters. This pan-India network empowers businesses to grow via trust. RCCI’s approach is ethical, value-driven, sustainable, and ummah-oriented.",
          "With the cost being just a fraction (1/10th) of other popular groups, the returns are unmatched. For me, RCCI is not just about networking; it’s about building trust, promoting businesses, and uplifting the ummah in both professional and personal lives. It is truly a growing organization shaping the future of business.",
        ],
      },
      {
        i: "62",
        n: "Mr. Mohammed Ashfaque",
        b: "Metro Super Market",
        t: [
          "I greatly benefited from the RIFAH Chamber of Commerce and Industry, as it helped me expand my new supply contacts. It also gave me the motivation to realize that religion and worldly life are not separate — in fact, this is our true work. Through it, both our worldly life and our Hereafter become better.",
        ],
      },
      {
        i: "63",
        n: "Mr. A K Mushak Deen",
        b: "Articorm Interiors Industries",
        t: [
          'Alhamdulillah, Being a member of the Rifah Chamber of Commerce and Industry has been an incredible experience. Through Rifah, I’ve connected with many like-minded entrepreneurs, gained valuable business insights, and received strong support for my business growth. The networking opportunities and collaborative environment have truly helped Articorm Interior Industries reach new heights. I’m proud to be a part of such a dynamic and supportive business community."',
          "Jazakallah hairan to rifah management",
        ],
      },
      {
        i: "64",
        n: "Mr. Israrur Rahman",
        b: "Indian food processor Nagpur",
        t: [
          "Rifah is one of the best platforms providing opportunities to scale up businesses through networking nationally and globally. Jazakallah khair.",
        ],
      },
      {
        i: "65",
        n: "Mr. Syed Laik Ahamad",
        b: "Digifix Meta",
        t: [
          "Rifah has been an incredible platform for my personal and professional growth. It gave me the opportunity to learn practically, connect with inspiring business leaders, and explore new ideas. What makes it truly special is the spirit of collaboration, where every member supports one another to grow in business and beyond.",
        ],
      },
      {
        i: "66",
        n: "Mr. Moazam Ali",
        b: "Prisma Refrigeration",
        t: [
          "I appreciate Rifah... business network platform. Joined Rifah to expand my business,lac of funds can't do so, Prisma Refrigeration Manufacturing ice cubes a miniature industrial activity",
        ],
      },
      {
        i: "67",
        n: "Mr. Shahid Ansari",
        b: "Resha Overseas",
        t: [
          "I'm thrilled to share my wonderful experience with the Rifah Chamber of Commerce! Their business meetings in different cities are truly impressive, providing a platform for professionals to connect and grow. I'm grateful for their efforts in empowering people and fostering economic growth. May Allah bless Rifah for their selfless work and continue to inspire others. I highly recommend Rifah Chamber of Commerce for anyone looking to expand their network and business opportunities.",
        ],
      },
      {
        i: "68",
        n: "Mr. Syed Basheer Ahmed",
        b: "Sahar Skill Development Center",
        t: [
          "During the early days of my startup, about two years ago, I received a referral through RIFAH. I am delighted to share that this referral has now converted into a Business MOU for the next three years. This experience proves that you never know which referral will turn into a business opportunity — and when. I truly appreciate RIFAH for being a constant enabler of such valuable connections.",
        ],
      },
      {
        i: "69",
        n: "Mr. Sherif Kulai",
        b: "Munchurkars cement concrete designers",
        t: [
          "Rifah Chamber of Commerce and Industry stands out as a strong partner for entrepreneurs, connecting us with the right people, resources, and opportunities to succeed.",
        ],
      },
      {
        i: "70",
        n: "Mr. Aqeel Syed",
        b: "Glamour Group",
        t: [
          "Rifah CCI is more than just a business network - it’s a family of entrepreneurs supporting each other. Joining it has opened doors to new opportunities, strong connections, and real growth for my business.",
        ],
      },
      {
        i: "71",
        n: "Mr. Zeeshan khan",
        b: "Liman pharmaceuticals private limited",
        t: [
          "Being associated with Rifah Chamber of Commerce and Industry has been an excellent journey. Rifah is not just a platform for entrepreneurs, but a true support system that empowers businesses to grow and succeed. Through its guidance, networking opportunities, and professional approach, I have been able to connect with like-minded people and explore new horizons for my business. The dedication of the chamber towards promoting ethical business practices and community development makes it stand out. I am truly grateful to be a part of Rifah and proud to call myself a member of this dynamic and progressive community.",
        ],
      },
      {
        i: "72",
        n: "Mr. Aftab Nadaf",
        b: "Caarva Import Export Traders",
        t: [
          "Beyond the professional connections, the team at Rifah provided the motivation and guidance I needed to push past my business fears and aim for bigger goals. Their support is more than just a service—it’s an investment in your potential. The Rifah Chamber of Commerce has been an invaluable partner in my business journey. Their network opened doors I couldn't have opened alone, leading to a crucial partnership that significantly boosted our sales.",
        ],
      },
      {
        i: "73",
        n: "Mr. Meer Mohiddin",
        b: "Oscar Electronics",
        t: [
          "For any entrepreneur or business owner seeking growth, support, and effective networking, Rifah Chamber of Commerce & Industries offers an enriching and empowering experience.",
        ],
      },
      {
        i: "74",
        n: "Mr. Md Rezwan Alam",
        b: "Mah It Solution",
        t: [
          "Rifah Chamber of Commerce and Industry has provided us with excellent support. Their assistance has helped us to improve our business significantly. Working with them has been a great experience.",
        ],
      },
      {
        i: "75",
        n: "Mr. Momin Hussain Mohammad",
        b: "Ameen Ehs Hub",
        t: [
          "We have been proud members of RIFAH Chamber of Commerce and Industries for the past 1.5 years. Alhamdulillah, this platform has given us not only valuable business opportunities but also strong connections across India.",
          "Through RIFAH, we have received genuine business inquiries and, at the same time, shared many referrals with fellow members—who have also benefitted. One of the most amazing aspects is the RIFAH Premium Group—the moment you post a requirement, people from all over India come forward to help without hesitation.",
          "This platform is not just about business—it is about humanity, culture, and ethics through business. Words may fall short to describe RIFAH, but in short: RIFAH is truly a blessing for entrepreneurs and business communities alike.",
        ],
      },
      {
        i: "76",
        n: "Mr. Atik Ahmed",
        b: "Healthy Chicken Feeds and Foods",
        t: [
          "Rifah doing a very nice work to gather our community talent and sharing knowledge that is very important.",
        ],
      },
      {
        i: "77",
        n: "Mr. Sameer Shaikh",
        b: "M-Tech Power Solutions",
        t: [
          "It was a truly wonderful and well-organized meeting. Everyone had the opportunity to introduce their business and services, which created a great networking environment.",
          "The session conducted by Mr. Sofyan was very informative and will definitely benefit those who are in the startup phase. It also gave us valuable insights to improve our marketing strategies.",
          'We sincerely thank and appreciate the Managing Committee of Rifah (Pune Chapter) for organizing such a productive session."',
        ],
      },
      {
        i: "78",
        n: "Mr. Mohammed Umar Sayeed",
        b: "Blooms Academy (Founder & CEO)",
        t: [
          "Alhamdulillah, being part of Rifah Chamber of Commerce & Industry has been a life-changing experience. Rifah is not just a platform for networking but a movement to strengthen and uplift the Muslim business community with unity, values, and professionalism. The guidance from our State and National leadership has inspired us to build the Tumkur Chapter with passion and vision. I look forward to contributing more actively towards Rifah’s mission of financial empowerment and community upliftment, InshaAllah.",
        ],
      },
      {
        i: "79",
        n: "Mr. RK Yusuf sharieff",
        b: "Wasi structures pvt ltd",
        t: [
          "RIFAH has been an exceptional business networking platform for entrepreneurs. The organization has consistently created opportunities for meaningful connections, collaboration & professional growth. We truly appreciate RIFAH’s commitment to empowering businesses & fostering a community built on trust & support. We are proud to be associated with Rifah Chamber of Commerce and Industry.",
        ],
      },
      {
        i: "",
        n: "Mr. Zaheer",
        b: "Connectop Property Management & Realestate",
        t: [
          "Alhamdulillah Im very happy with Rifah Chamber of Commerce and Industry . It has truly set a new benchmark for excellence in business advocacy and support. Their unwavering commitment to empowering entrepreneurs, fostering ethical business practices, and creating sustainable economic opportunities is both inspiring and impactful. Through its dynamic initiatives, RCCI has cultivated a powerful network of forward-thinking professionals and business leaders who are not only driving economic growth but also building a stronger, values-driven community. We are proud to be associated with an organization that combines professionalism, purpose, and a passion for progress in a spiritual way.. Rifah is not just a chamber—it is a movement for meaningful change in the business world, looking forward to achieve more and contribute more.",
        ],
      },
      {
        i: "",
        n: "Mr. Hashmi Syed Rafe",
        b: "Pioneer Industries",
        t: [
          'Being associated with Rifah Chamber of Commerce and Industry has been a truly rewarding experience. The Chamber consistently creates opportunities for business growth, knowledge sharing, and networking among entrepreneurs from diverse sectors. Their efforts in supporting enterprises, guiding business owners, and promoting ethical practices have added real value to my professional journey. I am grateful for the continuous encouragement and the strong platform they provide for business development and community upliftment."',
        ],
      },
      {
        i: "",
        n: "Mr. Altaf umar shaikh",
        b: "Mawiya foods pvt Ltd",
        t: [
          "Rifah Chamber of Commerce and Industry is a right and big step which was very necessary for our community, may Allah reward you for this",
        ],
      },
      {
        i: "",
        n: "Nuzhat Suhail Pasha",
        b: "ZAIQA",
        t: [
          "The journey of self-discovery is never easy — awareness often brings painful realizations.",
          "Mike Tyson once said, ‘Everyone has a plan until they get punched in the face.’ Life has shown me that true strength lies in enduring hardships, rising again, and adapting.",
          "My cloud kitchen journey began by accident, but today I thank Allah for connecting me with Rifah, which has given my business a new identity and direction.",
          "One lesson I’ve learned: ‘Hope is not a strategy.’ Business needs realistic planning, consistent action, and the courage to turn weaknesses into strengths.",
          "Over 13 years, Allah has taught me patience, tawakkul (trust), and conviction that my small business will one day grow into a leading brand, In shaa Allah.",
        ],
      },
    ],
    WHO = [
      [0, "Sultan Salahuddin", "State President, Delhi"],
      [1, "Mr. Yasir Kandoi", "Nujum Industries Pvt Ltd (Nujum Solar)"],
      [2, "Mr. Md Rezwan Alam", "Mah It Solution"],
      [3, "Rafeeq Ahmed", "Central Advisory Council"],
      [4, "Aqueeb", "Founder, AZ Studio"],
      [5, "Mr. Sherif Kulai", "Munchurkars cement concrete designers"],
      [6, "Sait Mulla Younus", "Central Advisory Council"],
      [7, "Riyaz Khan", "State President, MP"],
      [8, "Mr. Israrur Rahman", "Indian food processor Nagpur"],
      [9, "Mirza Afzal Baig", "Director"],
      [10, "Md. Beneyaz Alam", "State President, Chhattisgarh"],
      [11, "Mr. Sk Masihur Rahaman", "Modan (M.R)wood Supplies and Furniture"],
      [12, "Mr. Atik Ahmed", "Healthy Chicken Feeds and Foods"],
      [14, "Afroz Haider", "Director, Lotus Pharmaceuticals, Mumbai"],
      [15, "Mr. Zeeshan khan", "Liman pharmaceuticals private limited"],
      [16, "Suhail Sachora", "Central Advisory Council"],
      [17, "Mohammad Salman", "State President, Uttarakhand"],
      [18, "Mr. A K Mushak Deen", "Articorm Interiors Industries"],
      [19, "Mr. Noorahmed Hosamani", "Construction and Development"],
      [20, "Mr. Moazam Ali", "Prisma Refrigeration"],
      [21, "Mohammad Yusuf Ali Khan", "Director"],
      [22, "Mujahid Usslam", "State President, UP East"],
      [23, "Mr. Siraaj Sait", "Sait Exim Company"],
      [24, "Mr. RK Yusuf sharieff", "Wasi structures pvt ltd"],
      [26, "Mr. Mohammed Valliulla", "Karnataka Electric Corporation"],
      [27, "Mr. Meer Mohiddin", "Oscar Electronics"],
      [28, "Abdul Shakoor", "Central Advisory Council"],
      [29, "Mufeez Ahamed", "Heera solutions"],
      [30, "Mr. Mohammed Ashfaque", "Metro Super Market"],
      [31, "M H S Dabhoiwala", "DAWLA GLOBAL, Vadodra Gujarat"],
      [32, "Mr. Syed Basheer Ahmed", "Sahar Skill Development Center"],
      [33, "Syed Mumtaz", "Central Advisory Council"],
      [34, "Parwez Alam", "State President, UP West"],
      [
        35,
        "Mr. Syed Ikramulla",
        "Deep Transformation Coach, Motivational Speaker & Trainer.",
      ],
      [36, "S Ameenul Hasan", "Director"],
      [37, "Mohammed Kalim", "State President, West Bengal"],
    ],
    $ = (i) => document.getElementById(i),
    E = (s) => s.replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt() + ";"),
    R = document.documentElement,
    cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
    sm = (t) => t * t * (3 - 2 * t),
    mix = (a, b, t) => a + (b - a) * t,
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
    fine = matchMedia("(hover:hover)").matches;
  /* India as a dot grid. The outline is approximate and drawn for this design. */
  const IN = INDIA,
    LAND = [];
  for (let r = 0, v = 8; v < 37.2; v += 0.46, r++)
    for (let u = 68 + (r % 2) * 0.25; u < 98; u += 0.5) {
      let c = false;
      for (let i = 0, j = IN.length - 2; i < IN.length; j = i, i += 2)
        if (
          IN[i + 1] > v != IN[j + 1] > v &&
          u <
            ((IN[j] - IN[i]) * (v - IN[i + 1])) / (IN[j + 1] - IN[i + 1]) +
              IN[i]
        )
          c = !c;
      c && LAND.push([(u - 80.2) / 12, (v - 20.4) / 11.2]);
    }
  [
    [92.9, 13.4],
    [92.8, 12.9],
    [92.75, 12.4],
    [92.7, 11.9],
    [92.6, 11.5],
    [92.5, 10.7],
    [93.7, 7.2],
    [72.7, 11],
    [72.8, 10.3],
  ].forEach(([u, v]) => LAND.push([(u - 80.2) / 12, (v - 20.4) / 11.2]));
  const near = (el, fn, m) => {
    const o = new IntersectionObserver(
      (x) => {
        if (x.some((y) => y.isIntersecting)) {
          o.disconnect();
          fn();
        }
      },
      { rootMargin: m },
    );
    o.observe(el);
  };
  /* ---------- the scene: 3,439 lights, one for each business ---------- */
  const N = 3439,
    rnd = (
      (s) => () =>
        (s = (s * 16807) % 2147483647) / 2147483647
    )(77),
    ga = () => (rnd() + rnd() + rnd() - 1.5) / 1.5,
    F = 36,
    CH = [];
  C.forEach((s, k) =>
    s.c.forEach(
      (c) =>
        c[2] &&
        CH.push({
          n: c[0],
          s: k,
          far: c[4],
          x: (c[3] - 80.2) / 12,
          y: (c[2] - 20.4) / 11.2,
        }),
    ),
  );
  const P = [0, 1, 2, 3].map(() => new Float32Array(N * 3)),
    ID = new Float32Array(N * 3),
    FP = [0, 1, 2, 3].map(() => []);
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N,
      r = Math.sqrt(1 - y * y),
      a = i * 2.39996,
      d = i % 9 ? 1.02 : 1.25 + rnd() * 1.1;
    P[0].set([Math.cos(a) * r * d, y * d, Math.sin(a) * r * d], i * 3);
    const c = i % CH.length,
      m = CH[c],
      l = LAND[i - CH.length];
    if (i < CH.length) {
      P[2].set([m.x, m.y, 0.012], i * 3);
      ID.set([m.s, c, 1], i * 3);
    } else if (l) {
      P[2].set([l[0], l[1], 0], i * 3);
      ID.set([-9, -9, 0], i * 3);
    } else {
      P[2].set([m.x, m.y, 0], i * 3);
      ID.set([-9, -9, -1], i * 3);
    }
  }
  for (let i = 0; i < F; i++) {
    const y = 1 - (2 * (i + 0.5)) / F,
      r = Math.sqrt(1 - y * y),
      a = i * 2.39996;
    FP[0].push([Math.cos(a) * r * 1.06, y * 1.06, Math.sin(a) * r * 1.06]);
    const b = (i / F) * 6.2832;
    FP[2].push([
      Math.cos(a) * r * 5,
      y * 4,
      Math.abs(Math.sin(a) * r) * 3 + 1.5,
    ]);
    FP[1].push([
      ((i % 12) - 5.5) * 0.62 + (i % 24 > 11 ? 0.3 : 0),
      (((i / 12) | 0) - 2) * 0.86,
      -2.2 - rnd() * 0.8,
    ]);
    FP[3].push([Math.cos(b) * 1.9, 0, Math.sin(b) * 1.9]);
  }
  const WW = [];
  const word = (t, o) => {
    const c = document.createElement("canvas"),
      W = (c.width = 900),
      H = (c.height = 300),
      x = c.getContext("2d", { willReadFrequently: true });
    x.font = '600 230px "Poppins",sans-serif';
    x.textAlign = "center";
    x.textBaseline = "alphabetic";
    const k = Math.min(1, 860 / x.measureText(t).width);
    WW[o] = (x.measureText(t).width * k) / (W / 2);
    x.setTransform(k, 0, 0, k, W / 2, H / 2);
    x.fillText(t, 0, 80.5);
    const d = x.getImageData(0, 0, W, H).data,
      a = [];
    for (let v = 0; v < H; v += 2)
      for (let u = 0; u < W; u += 2)
        if (d[(v * W + u) * 4 + 3] > 128) a.push(u, v);
    const n = a.length / 2;
    for (let i = 0; i < N; i++) {
      const j = Math.floor(((i + rnd()) * n) / N) % n;
      P[o].set(
        [
          (a[j * 2] - W / 2) / (W / 2) + ga() * 0.002,
          -(a[j * 2 + 1] - H / 2) / (W / 2) + ga() * 0.002,
          ga() * (o == 1 ? 0.01 : 0.05),
        ],
        i * 3,
      );
    }
    if (o == 1)
      for (let i = 0; i < N; i += 9)
        P[1].set([ga() * 2.4, ga() * 1.5, -0.6 - rnd()], i * 3);
  };
  const shuffle = (o) => {
    for (let i = N - 1; i > 0; i--) {
      const j = (rnd() * (i + 1)) | 0;
      for (let k = 0; k < 3; k++) {
        const t = P[o][i * 3 + k];
        P[o][i * 3 + k] = P[o][j * 3 + k];
        P[o][j * 3 + k] = t;
      }
    }
  };
  const cv = $("gl"),
    gl = cv.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });
  let hs = -1,
    LP = [],
    prj = null,
    sel = -1,
    city = -1,
    arcs = 0,
    fit = () => {},
    draw = () => {};
  R.classList.add(gl ? "gl" : "nogl");
  if (gl) {
    const pr = (v, f) => {
      const p = gl.createProgram();
      for (const [t, s] of [
        [gl.VERTEX_SHADER, v],
        [gl.FRAGMENT_SHADER, f],
      ]) {
        const h = gl.createShader(t);
        gl.shaderSource(h, "#version 300 es\nprecision highp float;" + s);
        gl.compileShader(h);
        if (!gl.getShaderParameter(h, gl.COMPILE_STATUS))
          console.error(gl.getShaderInfoLog(h));
        gl.attachShader(p, h);
      }
      gl.linkProgram(p);
      const u = {};
      for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) {
        const n = gl.getActiveUniform(p, i).name;
        u[n] = gl.getUniformLocation(p, n);
      }
      return { p, u };
    };
    const CAM =
      "uniform float asp;const float D=3.4,K=2.2;vec4 cam(vec3 p){return vec4(p.x*K/asp,p.y*K,(D-p.z)*.1,D-p.z);}";
    const pts = pr(
      CAM +
        `layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec3 id;uniform mat3 Ra,Rb;uniform vec3 Oa,Ob;uniform float t,px,time,sel,city,mp,intro,nm,hr,lt;out vec4 c;
void main(){float h=fract(sin(float(gl_VertexID)*12.9898)*43758.547),h2=fract(h*91.7),h3=fract(h*57.3);float k=clamp(t*1.7-h*.7,0.,1.);k=k*k*(3.-2.*k);vec3 A=Ra*a+Oa,B=Rb*b+Ob;vec3 p=mix(A,B,k);float s=sin(k*3.14159);p+=s*.5*vec3(sin(h*40.+time*.3),cos(h2*40.),h3-.2);p*=1.+(1.-intro)*(1.5+3.*h);p.xy+=.004*vec2(sin(time*.9+h*50.),cos(time*.8+h2*50.));gl_Position=cam(p);
float on=mix(1.,.62,mp);float big=.6+h2*h2*1.7;vec3 warm=mix(vec3(1.,.62,.22),vec3(1.,.9,.68),h3),cool=mix(vec3(.3,.68,1.),vec3(.85,.95,1.),h3);vec3 col=mix(cool,warm,h>.45?1.:0.);
float hub=id.z>.5?1.:0.,hid=id.z<-.5?1.:0.;col=mix(col,mix(vec3(.34,.6,1.),vec3(1.,.76,.36),hub),mp);big=mix(big,mix(.8,1.6,hub),mp);on=mix(on,mix(.8,1.1,hub)*(1.-hid),mp);
if(hub>.5&&(sel>=0.||city>=0.)){bool m=city>=0.?abs(id.y-city)<.5:abs(id.x-sel)<.5;on=mix(on,m?1.15:.22,mp);big*=mix(1.,m?1.5:.7,mp);}
on*=1.-.8*nm;on*=mix(1.,h2<.55?0.:.75,hr);
float tw=.8+.2*sin(time*(1.+h*2.)+h2*30.);float fog=clamp(1.15-(3.4-p.z-2.3)*.32,.25,1.);c=vec4(col*tw*on,fog*intro);if(lt>.5){vec3 lc=mix(mix(vec3(.05,.31,.7),vec3(.12,.5,.92),h3),mix(vec3(.77,.09,.11),vec3(.87,.5,.05),h3),h>.62?1.:0.);lc=mix(lc,mix(vec3(.36,.58,.86),vec3(.77,.09,.11),hub),mp);c=vec4(lc,min(1.,tw*on*1.15)*mix(-.05,1.,fog)*intro);}gl_PointSize=clamp(px*big*.0105*2.2/gl_Position.w*3.4/2.2,1.6,22.);}`,
      `in vec4 c;uniform float lt;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*4.5)*.75+smoothstep(.42,.2,d);g*=smoothstep(1.,.75,d);float w=fwidth(d);float a=smoothstep(.6+w,.6-w,d)*c.a;o=lt>.5?vec4(c.rgb*a,a):vec4(c.rgb*g*c.a,0.);}`,
    );
    const fac = pr(
      CAM +
        `layout(location=0)in vec3 p;layout(location=1)in vec4 uvq;layout(location=2)in vec2 sh;out vec4 v;out vec2 s;void main(){v=uvq;s=sh;gl_Position=cam(p);}`,
      `in vec4 v;in vec2 s;uniform float lt;uniform sampler2D tx;out vec4 o;void main(){vec2 q=abs(v.zw)-vec2(.8,1.)+.16;float d=length(max(q,0.))-.16;float a=smoothstep(.015,-.015,d)*s.y;float e=mix(s.x,.68+.32*s.x,lt);vec3 c=texture(tx,v.xy,-.6).rgb*e+mix(vec3(.02,.05,.13),vec3(.74,.85,.98),lt)*(1.-e);c=mix(c,mix(vec3(.75,.9,1.)*s.x,vec3(1.),lt),smoothstep(-.045,-.025,d)*mix(.8,1.,lt));vec2 q2=abs(v.zw+vec2(0.,.05))-vec2(.8,1.)+.16;float h=smoothstep(.16,-.12,length(max(q2,0.))-.16)*.42*lt*s.y*(1.-a);o=vec4(c*a+vec3(.03,.13,.36)*h,a+h);}`,
    );
    /* the light globe's glass body */
    const orb = pr(
      CAM +
        `uniform vec3 Oa;uniform float r;out vec2 v;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;v*=1.25;gl_Position=cam(Oa+vec3(v*r,0.));}`,
      `in vec2 v;uniform float al;out vec4 o;void main(){float d=length(v);float w=fwidth(d);float i=smoothstep(1.+w,1.-w,d);float b=i*(.1+.34*pow(min(d,1.),5.)+.16*clamp(dot(v,vec2(.5,-.7)),0.,1.));b*=1.-.75*smoothstep(.55,0.,length(v-vec2(-.42,.48)));float h=(1.-i)*.3*pow(clamp((1.25-d)*4.,0.,1.),2.);float a=(b+h)*al;o=vec4(vec3(.1,.42,.92)*a,a);}`,
    );
    const lin = pr(
      CAM +
        `layout(location=0)in vec3 a;layout(location=1)in vec2 k;uniform mat3 Ra;uniform vec3 Oa;out vec2 v;out float z;void main(){v=k;vec3 p=Ra*a+Oa;z=p.z;gl_Position=cam(p);}`,
      `in vec2 v;in float z;uniform float time,al,arc,lt;uniform vec3 col;out vec4 o;void main(){float g=arc>.5?.35+1.1*exp(-40.*pow(fract(v.x-time*.35-v.y)-.5,2.)):clamp(z*.5+.55,.08,1.);float a=min(1.,g*al*.8);o=lt>.5?vec4(col*a,a):vec4(col*g*al,0.);}`,
    );
    const vao = () => {
        const v = gl.createVertexArray();
        gl.bindVertexArray(v);
        return v;
      },
      buf = (d, u = gl.STATIC_DRAW) => {
        const b = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, d, u);
        return b;
      },
      at = (b, l, n, st = 0, of = 0) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.enableVertexAttribArray(l);
        gl.vertexAttribPointer(l, n, gl.FLOAT, false, st * 4, of * 4);
      };
    word("3,439", 1);
    word("RIFAH", 3);
    shuffle(1);
    shuffle(3);
    const PB = P.map((p) => buf(p)),
      IB = buf(ID),
      PV = vao(),
      FV = vao(),
      FB = buf(new Float32Array(F * 6 * 9), gl.DYNAMIC_DRAW);
    at(FB, 0, 3, 9, 0);
    at(FB, 1, 4, 9, 3);
    at(FB, 2, 2, 9, 7);
    const FD = new Float32Array(F * 54);
    document.fonts.load('600 230px "Poppins"').then(() => {
      word("3,439", 1);
      word("RIFAH", 3);
      shuffle(1);
      shuffle(3);
      [1, 3].forEach((i) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, PB[i]);
        gl.bufferData(gl.ARRAY_BUFFER, P[i], gl.STATIC_DRAW);
      });
      size();
      kick();
    });
    /* network lines between neighbouring faces */
    const L = [];
    FP[0].forEach((a, i) =>
      FP[0]
        .map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j])
        .sort((x, y) => x[0] - y[0])
        .slice(1, 5)
        .forEach(([, j]) => {
          if (j > i) L.push(...a, 0, 0, ...FP[0][j], 0, 0);
        }),
    );
    const LV = vao(),
      LB = buf(new Float32Array(L));
    at(LB, 0, 3, 5, 0);
    at(LB, 1, 2, 5, 3);
    const LN = L.length / 5;
    const AV = vao(),
      AB = buf(new Float32Array(5), gl.DYNAMIC_DRAW);
    at(AB, 0, 3, 5, 0);
    at(AB, 1, 2, 5, 3);
    arcs = () => {
      const A = [],
        hub = CH.find((c) => c.n == "Mumbai");
      let from = hub,
        to;
      if (sel >= 0) {
        to = CH.filter((c) => c.s == sel && !c.far);
        const mx = to.reduce((s, c) => s + c.x, 0) / to.length,
          my = to.reduce((s, c) => s + c.y, 0) / to.length;
        from = to
          .slice()
          .sort(
            (a, b) =>
              Math.hypot(a.x - mx, a.y - my) - Math.hypot(b.x - mx, b.y - my),
          )[0];
      } else if (city >= 0) to = [CH[city]];
      else
        to = "Delhi Bengaluru Chennai Kolkata Hyderabad Lucknow"
          .split(" ")
          .map((n) => CH.find((c) => c.n == n))
          .filter(Boolean);
      to.forEach((c, j) => {
        const d = Math.hypot(c.x - from.x, c.y - from.y);
        if (d < 0.004) return;
        const pt = (u) => [
          mix(from.x, c.x, u),
          mix(from.y, c.y, u),
          Math.sin(u * Math.PI) * d * 0.42 + 0.01,
        ];
        for (let i = 0; i < 28; i++)
          A.push(
            ...pt(i / 28),
            i / 28,
            j * 0.13,
            ...pt((i + 1) / 28),
            (i + 1) / 28,
            j * 0.13,
          );
      });
      arcs.n = A.length / 5;
      gl.bindBuffer(gl.ARRAY_BUFFER, AB);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(A), gl.DYNAMIC_DRAW);
      kick();
    };
    const tx = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([12, 40, 95, 255]),
    );
    const im = new Image();
    let ready = 0;
    im.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR,
      );
      const x = gl.getExtension("EXT_texture_filter_anisotropic");
      x && gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      ready = 1;
      t0 = performance.now();
      kick();
    };
    addEventListener(
      "rifah-images",
      () =>
        (im.src = innerWidth <= 820 ? "/rifah/faces-s.webp" : window.IMG.faces),
    );
    const rot = (x, y) => {
        const a = Math.cos(x),
          b = Math.sin(x),
          c = Math.cos(y),
          d = Math.sin(y);
        return [c, b * d, -a * d, 0, a, b, d, -b * c, a * c];
      },
      ap = (m, p, s, o) => [
        (m[0] * p[0] + m[3] * p[1] + m[6] * p[2]) * s + o[0],
        (m[1] * p[0] + m[4] * p[1] + m[7] * p[2]) * s + o[1],
        (m[2] * p[0] + m[5] * p[1] + m[8] * p[2]) * s + o[2],
      ];
    let W,
      H,
      asp,
      hw,
      mob,
      dpr,
      G,
      t0 = performance.now(),
      cur = null,
      yaw = 0,
      vy = 0.0016,
      pit = 0.12,
      mx = 0,
      my = 0,
      ex = 0,
      ey = 0,
      raf = 0,
      last = 0,
      slow = 0,
      q = 1,
      hv = -1,
      pt = null,
      moved = 0,
      down = 0,
      lx = 0;
    const wb = $("who"),
      HZ = new Float32Array(F);
    const HH = 1.545;
    const size = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      const sc = devicePixelRatio || 1;
      dpr = Math.max(Math.min(sc, 2) * q, Math.min(sc, 1.2));
      cv.width = W * dpr;
      cv.height = H * dpr;
      asp = W / H;
      hw = HH * asp;
      mob = W <= 820;
      const y = (i) => $(i).getBoundingClientRect().top + scrollY;
      G = {
        map: y("presence"),
        num: y("numbers"),
        ev: y("steps"),
        end: y("end"),
        endb: y("end") + $("end").offsetHeight,
        vh: innerHeight,
      };
      /* phones: the whole globe fits between the buttons and the screen's end */
      const top =
          document.querySelector(".hero .acts").getBoundingClientRect().bottom +
          scrollY +
          14,
        room = innerHeight - 10 - top;
      G.gs = ((Math.min(W - 16, room) / H) * HH) / 1.36;
      G.gy = (1 - (2 * top + room) / H) * HH;
      const bx = (d, e) => {
          const a = document
              .querySelector(d + " .dock")
              .getBoundingClientRect().top,
            b = document.querySelector(d + " " + e).getBoundingClientRect();
          return [b.left, b.top - a, b.right, b.bottom - a];
        },
        n = bx(".num", "#bn");
      G.ny = (1 - (n[1] + n[3]) / H) * HH;
      G.ns = (((n[2] - n[0]) / W) * 2 * hw) / WW[1];
      const pb = bx(".map", ".pan"),
        L = mob ? 14 : pb[2] + 30,
        Rr = W - (mob ? 14 : 24),
        t = mob ? bx(".map", "h2")[3] + 8 : 100,
        b = mob ? bx(".map", "#q")[1] - 12 : innerHeight - 24;
      G.lab = !mob || b - t > 200;
      G.ms = Math.min(
        (((Rr - L) / W) * 2 * hw) / 2.5,
        (((b - t) / H) * 2 * HH) / 2.66,
      );
      G.mo = [
        ((L + Rr) / W - 1) * hw - 0.19 * G.ms,
        (1 - (t + b) / H) * HH - 0.19 * G.ms,
        0,
      ];
      /* phones: the word and the ring share the room above the last heading */
      const ht = 76,
        hb = bx(".end", "h2")[1] - 14,
        k = Math.min(1, (hb - ht) / (W * 0.46)),
        mid = (ht + hb) / 2,
        wy = (px, z) => ((1 - (2 * px) / H) * (3.4 + z)) / 2.2;
      G.es = hw * 0.84 * k;
      G.ek = k;
      G.ey = wy(mid - W * 0.12 * k, 0);
      G.er = wy(mid + W * 0.13 * k, 0.4);
    };
    const conf = (k) =>
      k == 0
        ? mob
          ? { s: G.gs, o: [0, G.gy, 0] }
          : { s: Math.min(0.84, hw * 0.36), o: [hw * 0.48, -0.15, 0] }
        : k == 2
          ? { s: G.ms, o: G.mo }
          : k == 1
            ? { s: G.ns, o: [0, G.ny, 0] }
            : {
                s: mob ? G.es : Math.min(hw * 0.6, 0.92),
                o: [0, mob ? G.ey : 0.83, 0],
              };
    const rt = (k, T) =>
      k == 0
        ? rot(pit + ey * 0.1, yaw)
        : k == 2
          ? rot(-0.1 + ey * 0.05, ex * 0.1)
          : k == 1
            ? rot(0, 0)
            : rot(ey * 0.12, ex * 0.22 + Math.sin(T * 0.3) * 0.05);
    const scl = (m, s) => m.map((v) => v * s);
    const target = (y) => {
      const h = G.vh;
      if (y > G.ev + h) return 3;
      return (
        sm(cl((y - G.map + h * 0.8) / (h * 1.1))) +
        sm(cl((y - G.num + h * 0.8) / (h * 0.95)))
      );
    };
    const SL = {
        punjab: [73.4, 31.2],
        uttarakhand: [81.4, 30.6],
        delhi: [74, 29],
        "up-west": [81.2, 28.6],
        rajasthan: [72.7, 26.7],
        "up-east": [82.2, 26.6],
        bihar: [88.4, 25],
        gujarat: [70.6, 22.9],
        mp: [77.8, 23.6],
        "west-bengal": [92, 22.6],
        chhattisgarh: [83.4, 21.3],
        maharashtra: [75.4, 19.4],
        telangana: [81, 17.2],
        goa: [70.6, 15.6],
        karnataka: [77.2, 14.2],
        "tamil-nadu": [82, 11.2],
      },
      labs = C.map((s) => ({
        n: s.n,
        q: s.c.length,
        x: (SL[s.k][0] - 80.2) / 12,
        y: (SL[s.k][1] - 20.4) / 11.2,
      })),
      LE = [];
    for (let i = 0; i < 16; i++)
      LE.push($("lab").appendChild(document.createElement("span")));
    draw = (now) => {
      raf = 0;
      /* phones draw every second frame, to save the battery */
      if (mob && last && now - last < 28) return kick();
      const y = scrollY,
        vis = y < G.ev + G.vh * 0.55 || y > G.end - G.vh * 1.5;
      cv.style.visibility = vis ? "" : "hidden";
      const off =
        y > G.end - G.vh * 1.5
          ? Math.max(0, y - (G.endb - G.vh))
          : Math.max(0, y - (G.ev - G.vh));
      cv.style.transform = off ? `translateY(${-off}px)` : "";
      /* the state picture belongs to the map only */
      if (y > G.ev - G.vh * 0.6 && $("sc").classList.contains("on")) hov(-1);
      if (!vis) {
        $("lab").style.visibility = "hidden";
        cur = y > G.ev + G.vh ? 3 : cur;
        last = 0;
        return;
      }
      const dt = last ? Math.min(50, now - last) : 16;
      if (last && !calm && now - t0 > 3500) {
        slow = slow * 0.95 + (now - last) * 0.05;
        if (slow > (mob ? 46 : 30) && q > 0.6) {
          q *= 0.8;
          slow = 16;
          size();
        }
      }
      last = now;
      const T = calm ? 4 : now / 1000,
        tg = target(y);
      cur =
        cur === null || calm || (Math.abs(tg - cur) > 1.4 && tg == 3)
          ? tg
          : cur + (tg - cur) * (1 - Math.exp(-dt / 110));
      if (calm) cur = Math.round(cur);
      if (!calm) {
        if (!down) vy += ((hv < 0 ? 0.0016 : 0) - vy) * (hv < 0 ? 0.03 : 0.16);
        yaw += (vy * dt) / 16;
        ex += (mx - ex) * 0.06;
        ey += (my - ey) * 0.06;
      }
      const intro = calm
        ? 1
        : ready
          ? 1 - Math.pow(1 - cl((now - t0) / 1900), 3)
          : 0.0;
      const a = Math.min(3, Math.floor(cur + 1e-4)),
        b = Math.min(3, a + 1),
        t = cl(cur - a),
        ca = conf(a),
        cb = conf(b),
        Ra = rt(a, T),
        Rb = rt(b, T),
        mp = a == 2 ? 1 - t : b == 2 ? t : 0;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const lt = R.dataset.theme == "light" ? 1 : 0;
      if (lt && a == 0 && t < 0.5) {
        gl.useProgram(orb.p);
        gl.uniform1f(orb.u.asp, asp);
        gl.uniform3fv(orb.u.Oa, ca.o);
        gl.uniform1f(orb.u.r, ca.s * 1.04);
        gl.uniform1f(orb.u.al, intro ** 3 * (1 - t * 2));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (a == 0 && t < 0.5) {
        gl.useProgram(lin.p);
        gl.bindVertexArray(LV);
        gl.uniform1f(lin.u.asp, asp);
        gl.uniformMatrix3fv(lin.u.Ra, false, scl(Ra, ca.s));
        gl.uniform3fv(lin.u.Oa, ca.o);
        gl.uniform1f(lin.u.time, T);
        gl.uniform1f(lin.u.arc, 0);
        gl.uniform1f(lin.u.al, 0.75 * intro ** 4 * (1 - t * 2));
        gl.uniform1f(lin.u.lt, lt);
        if (lt) gl.uniform3f(lin.u.col, 0.12, 0.38, 0.82);
        else gl.uniform3f(lin.u.col, 0.3, 0.62, 1);
        gl.drawArrays(gl.LINES, 0, LN);
      }
      if (mp > 0.55 && arcs.n) {
        const m = a == 2 ? Ra : Rb,
          c = a == 2 ? ca : cb;
        gl.useProgram(lin.p);
        gl.bindVertexArray(AV);
        gl.uniform1f(lin.u.asp, asp);
        gl.uniformMatrix3fv(lin.u.Ra, false, scl(m, c.s));
        gl.uniform3fv(lin.u.Oa, c.o);
        gl.uniform1f(lin.u.time, T);
        gl.uniform1f(lin.u.arc, 1);
        gl.uniform1f(lin.u.al, ((mp - 0.55) / 0.45) * 0.75);
        gl.uniform1f(lin.u.lt, lt);
        if (lt) gl.uniform3f(lin.u.col, 0.77, 0.09, 0.11);
        else gl.uniform3f(lin.u.col, 1, 0.68, 0.28);
        gl.drawArrays(gl.LINES, 0, arcs.n);
      }
      gl.useProgram(pts.p);
      gl.bindVertexArray(PV);
      at(PB[a], 0, 3);
      at(PB[b], 1, 3);
      at(IB, 2, 3);
      const u = pts.u;
      gl.uniform1f(u.asp, asp);
      gl.uniformMatrix3fv(u.Ra, false, scl(Ra, ca.s));
      gl.uniformMatrix3fv(u.Rb, false, scl(Rb, cb.s));
      gl.uniform3fv(u.Oa, ca.o);
      gl.uniform3fv(u.Ob, cb.o);
      gl.uniform1f(u.t, t);
      gl.uniform1f(u.px, cv.height * (mob ? 0.72 : 1));
      gl.uniform1f(u.time, T);
      gl.uniform1f(u.sel, sel >= 0 ? sel : city < 0 ? hs : -1);
      gl.uniform1f(u.city, city);
      gl.uniform1f(u.mp, mp);
      const nm = sm(cl((cur - 0.8) / 0.17)) * (1 - cl((cur - 1) / 0.2));
      gl.uniform1f(u.nm, nm);
      $("bn").style.opacity = nm;
      gl.uniform1f(u.hr, a == 0 ? 1 - t : 0);
      gl.uniform1f(u.intro, intro);
      gl.uniform1f(u.lt, lt);
      gl.drawArrays(gl.POINTS, 0, N);
      /* faces */
      if (cur >= 0.2 && hv >= 0) {
        hv = -1;
        pt = null;
        wb.classList.remove("on");
      }
      if (ready && Math.abs(cur - 2) > 0.02) {
        const al = [1, 0, 0, 1],
          sz = [mob ? 0.16 : 0.126, 0.24, 0.3, mob ? 0.115 * G.ek : 0.14],
          R3 = (k) =>
            k == 3
              ? rot(0.2, T * 0.12)
              : k == 1
                ? rot(ey * 0.05, ex * 0.06)
                : k == 2
                  ? rot(0, 0)
                  : null,
          Q = [];
        const ma = R3(a) || Ra,
          mb = R3(b) || Rb,
          oa =
            a == 3
              ? [0, mob ? G.er : ca.o[1] - 0.4, mob ? -0.4 : -1]
              : a == 1
                ? [0, 0, 0]
                : ca.o,
          ob =
            b == 3
              ? [0, mob ? G.er : cb.o[1] - 0.4, mob ? -0.4 : -1]
              : b == 1
                ? [0, 0, 0]
                : cb.o,
          rs = mob ? Math.min(0.8, hw * 0.42) * G.ek : 0.86,
          sa = a == 0 ? ca.s : a == 3 ? rs : 1,
          sb = b == 0 ? cb.s : b == 3 ? rs : 1;
        for (let i = 0; i < F; i++) {
          const d = ((i * 37) % 60) / 60,
            k = sm(cl(t * 1.5 - d * 0.5)),
            A = ap(ma, FP[a][i], sa, oa),
            B = ap(mb, FP[b][i], sb, ob),
            p = [0, 1, 2].map(
              (j) => mix(A[j], B[j], k) * (1 + (1 - intro) * (1 + d * 2)),
            );
          if (p[2] > 3) continue;
          const st = a == 0 ? sa : 1,
            z = mix(
              a == 0
                ? cl((A[2] / sa + 1.1) / 2.2)
                : a == 3
                  ? cl((A[2] - oa[2]) / rs / 3.8 + 0.5)
                  : 1,
              b == 3 ? cl((B[2] - ob[2]) / rs / 3.8 + 0.5) : 1,
              k,
            );
          Q.push([
            p,
            mix(sz[a] * st, sz[b], k),
            0.16 + 0.84 * z,
            mix(al[a], al[b], k) * intro * cl((3 - p[2]) * 1.2),
            i,
          ]);
        }
        for (const e of Q) {
          const i = e[4],
            g = (HZ[i] += ((i == hv ? 1 : 0) - HZ[i]) * (calm ? 1 : 0.2));
          if (g > 0.004) {
            e[1] *= 1 + 0.42 * g;
            e[2] = mix(e[2], 1, g);
            e[3] = mix(e[3], 1, g);
          }
        }
        Q.sort((x, y) => (x[4] == hv) - (y[4] == hv) || x[0][2] - y[0][2]);
        /* which face is under the pointer */
        let hit = null;
        if (pt && !(down && moved) && cur < 0.2 && intro > 0.95)
          for (let j = Q.length; j--;) {
            const [p, s] = Q[j],
              w = 3.4 - p[2],
              X = (((p[0] * 2.2) / asp / w + 1) / 2) * W,
              Y = ((1 - (p[1] * 2.2) / w) / 2) * H,
              hx = ((s * 0.8 * 2.2) / asp / w / 2) * W,
              hy = ((s * 1.25 * 2.2) / w / 2) * H;
            if (Math.abs(pt[0] - X) < hx && Math.abs(pt[1] - Y) < hy) {
              hit = [Q[j][4], X, Y, hy];
              break;
            }
          }
        const nh = hit ? hit[0] : -1;
        if (nh != hv) {
          hv = nh;
          if (hv >= 0) {
            wb.children[0].textContent = WHO[hv][1];
            wb.children[1].textContent = WHO[hv][2];
          }
          wb.classList.toggle("on", hv >= 0);
          if (calm) kick();
        }
        if (hit) {
          const w = wb.offsetWidth,
            h = wb.offsetHeight,
            tp = hit[2] - hit[3] - h - 10,
            lim = document.querySelector(".top").offsetHeight + 6;
          wb.style.transform = `translate(${cl(hit[1] - w / 2, 10, W - w - 10).toFixed(1)}px,${(tp < lim ? hit[2] + hit[3] + 10 : tp).toFixed(1)}px)`;
        }
        let o = 0;
        for (const [p, s, sh, al2, i] of Q) {
          /* a little wider than the photo, to hold its shadow */
          const E = 1.2,
            c = WHO[i][0],
            U = (c % 12) / 12,
            V = ((c / 12) | 0) / 5;
          for (const [X, Y] of [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, -1],
            [1, 1],
            [-1, 1],
          ]) {
            FD.set(
              [
                p[0] + X * s * E,
                p[1] + Y * s * 1.25 * E,
                p[2],
                U + ((X * E + 1) / 2) * 0.0825 + 0.0004,
                V + ((1 - Y * E) / 2) * 0.199 + 0.0005,
                X * 0.8 * E,
                Y * E,
                sh,
                al2,
              ],
              o,
            );
            o += 9;
          }
        }
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(fac.p);
        gl.bindVertexArray(FV);
        gl.bindBuffer(gl.ARRAY_BUFFER, FB);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, FD);
        gl.uniform1f(fac.u.asp, asp);
        gl.uniform1f(fac.u.lt, lt);
        gl.bindTexture(gl.TEXTURE_2D, tx);
        gl.drawArrays(gl.TRIANGLES, 0, o / 9);
      }
      /* city names */
      const on = mp > 0.9;
      $("lab").style.visibility = on ? "visible" : "hidden";
      if (!on) {
        prj = null;
        hs >= 0 && hov(-1);
      }
      if (on) {
        const m = a == 2 ? Ra : Rb,
          c = a == 2 ? ca : cb;
        prj = (x, y) => {
          const p = ap(m, [x, y, 0], c.s, c.o),
            w = 3.4 - p[2];
          return [
            (((p[0] * 2.2) / asp / w + 1) / 2) * W,
            ((1 - (p[1] * 2.2) / w) / 2) * H,
          ];
        };
        const l =
          city >= 0
            ? [city]
            : sel >= 0
              ? CH.map((x, i) => (x.s == sel && !x.far ? i : -1))
                  .filter((i) => i >= 0)
                  .filter((_, i, z) => i % Math.ceil(z.length / 6) == 0)
              : G.lab
                ? labs
                : [];
        const pl = [];
        LE.forEach((e, i) => {
          if (l[i] === undefined) {
            e.textContent = "";
            return;
          }
          const S0 = l === labs,
            h = S0 ? l[i] : CH[l[i]],
            p = ap(m, [h.x, h.y, 0], c.s, c.o),
            w = 3.4 - p[2];
          const X = (((p[0] * 2.2) / asp / w + 1) / 2) * W,
            Y = ((1 - (p[1] * 2.2) / w) / 2) * H;
          if (
            !S0 &&
            pl.some((q) => Math.abs(q[0] - X) < 100 && Math.abs(q[1] - Y) < 22)
          ) {
            e.textContent = "";
            return;
          }
          pl.push([X, Y]);
          if (e.textContent != h.n) {
            e.className = S0 ? "st" : "";
            e.textContent = h.n;
          }
          if (S0) {
            e.classList.toggle("hot", i == hs);
            LP[i] = [X, Y, e.offsetWidth / 2 + 6];
          }
          e.style.transform = S0
            ? `translate(${X.toFixed(1)}px,${(Y - 12).toFixed(1)}px) translateX(-50%)`
            : `translate(${((((p[0] * 2.2) / asp / w + 1) / 2) * W + 10).toFixed(1)}px,${(((1 - (p[1] * 2.2) / w) / 2) * H - 13).toFixed(1)}px)`;
        });
      }
      if (!calm) raf = requestAnimationFrame(draw);
    };
    const kick = () => {
      raf ||= requestAnimationFrame(draw);
    };
    size();
    arcs();
    /* on phones the open panel leaves the map less room */
    fit = () => mob && size();
    document.fonts.ready.then(() => {
      size();
      kick();
    });
    addEventListener("rifah-theme", kick);
    addEventListener("scroll", kick, { passive: true });
    new ResizeObserver(() => {
      size();
      kick();
    }).observe(document.body);
    const he = $("hero");
    he.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType == "touch") return;
        pt = e.target.closest("a") ? null : [e.clientX, e.clientY];
        if (calm) kick();
      },
      { passive: true },
    );
    he.addEventListener("pointerleave", (e) => {
      if (e.pointerType != "touch") {
        pt = null;
        if (calm) kick();
      }
    });
    let sx = 0;
    addEventListener(
      "pointerdown",
      (e) => {
        sx = e.clientX;
        moved = 0;
        if (e.pointerType == "touch") {
          pt =
            he.contains(e.target) && !e.target.closest("a")
              ? [e.clientX, e.clientY]
              : null;
          if (calm) kick();
        }
      },
      { passive: true },
    );
    addEventListener(
      "pointermove",
      (e) => {
        if (down && Math.abs(e.clientX - sx) > 5) {
          moved = 1;
          if (e.pointerType == "touch") pt = null;
        }
      },
      { passive: true },
    );
    he.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a")) return;
      down = 1;
      lx = e.clientX;
    });
    addEventListener(
      "pointermove",
      (e) => {
        mx = (e.clientX / innerWidth) * 2 - 1;
        my = (e.clientY / innerHeight) * 2 - 1;
        if (down) {
          vy = (e.clientX - lx) * 0.0045;
          if (calm) {
            yaw += vy;
            kick();
          }
          lx = e.clientX;
        }
      },
      { passive: true },
    );
    addEventListener("pointerup", () => (down = 0));
    addEventListener("pointercancel", () => (down = 0));
    cv.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      cv.style.display = "none";
      R.classList.replace("gl", "nogl");
    });
    draw.kick = kick;
    kick();
  }
  const kick = () => draw.kick?.();
  /* ---------- chapter finder ---------- */
  const mark = (k) =>
      [...$("chips").children].forEach((b, i) =>
        b.setAttribute("aria-pressed", i == k),
      ),
    list = (a) =>
      "<ul>" +
      a
        .map(
          (x) =>
            `<li><a data-c="${E(x[0].split(",")[0])}" href="https://rifah.org${x[1]}">${E(x[0])}</a></li>`,
        )
        .join("") +
      "</ul>",
    upd = () => {
      arcs && arcs();
      kick();
    };
  /* counts the panel's changes, so a late answer cannot replace a newer one */
  let turn = 0;
  const ic = (d) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,
    BK = `<button class="bk" type="button">${ic('<path d="M15 5l-7 7 7 7"/>')}All states</button>`,
    open = (h, bk = BK) => {
      turn++;
      $("res").innerHTML = h ? bk + h : "";
      document.querySelector(".pan").classList.toggle("open", !!h);
      fit();
      $("res").scrollTop = 0;
    };
  const nch = (s) => s.c.length + (s.c.length == 1 ? " chapter" : " chapters"),
    pic = (s) => IMG["s_" + s.k.replace("-", "_")];
  /* picture card for the state under the pointer */
  function hov(k) {
    hs = k;
    const b = $("sc"),
      q = LP[k];
    if (k < 0 || !q || !prj || innerWidth <= 820) {
      b.classList.remove("on");
      hs = k < 0 || !prj ? -1 : k;
      return kick();
    }
    const s = C[k],
      i = b.querySelector("img");
    if (b.dataset.k != k) {
      b.dataset.k = k;
      i.src = pic(s);
      b.querySelector("b").textContent = s.n;
      b.querySelector("span").textContent = nch(s);
    }
    b.classList.add("on");
    kick();
  }
  const PIN =
      '<path d="M12 21.500s7-6.200 7-11.700a7 7 0 0 0-14 0c0 5.500 7 11.700 7 11.700z"/><circle cx="12" cy="9.800" r="2.600"/>',
    TEL =
      '<path d="M6.5 3.5h3l1.5 4.2-2 1.5a12 12 0 0 0 5.800 5.800l1.500-2 4.200 1.500v3a2 2 0 0 1-2.200 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z"/>',
    MAIL =
      '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.500 6.200L20.500 7"/>',
    MAN =
      '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>';
  /* one chapter: its contact and the next event. `at` is the chapter shown. */
  let at = -1,
    info;
  const details = () =>
    (info ||= fetch("/rifah/chapters.json").then((r) =>
      r.ok ? r.json() : Promise.reject(r.status),
    ));
  /* read ahead while the visitor is still on the section before the map */
  near($("presence"), () => details().catch(() => (info = 0)), "100% 0px");
  const day = (d) =>
    new Date(d + "T00:00").toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  const town = async (path) => {
    const k = C.findIndex((s) => s.c.some((c) => c[1] == path)),
      s = C[k],
      name = s.c.find((c) => c[1] == path)[0];
    const show = (h) => {
      open(
        h,
        `<button class="bk" type="button" data-s="${k}">${ic('<path d="M15 5l-7 7 7 7"/>')}${s.n} chapters</button>`,
      );
      $("res").querySelector(".bk").focus({ preventScroll: true });
    };
    mark(k);
    sel = k;
    at = city = CH.findIndex((c) => c.s == k && c.n == name);
    $("q").value = "";
    upd();
    hov(-1);
    show(
      `<div class="hdr"><h3>${E(name)}<small>${s.n}</small></h3></div><p>Loading…</p>`,
    );
    const mine = turn;
    let D;
    try {
      D = await details();
      if (turn != mine) return;
    } catch {
      info = 0;
      if (turn != mine) return;
      location.href = "https://rifah.org" + path;
      return;
    }
    const [tel, mail, man] = D.contacts[path.replace("/states/", "")] || [],
      own = tel || mail,
      n = new Date(),
      now = new Date(n - n.getTimezoneOffset() * 6e4)
        .toISOString()
        .slice(0, 10),
      next = D.events
        .filter((e) => e.d >= now && e.state == s.n)
        .sort((a, b) => (a.d + a.t < b.d + b.t ? -1 : 1)),
      here = next.find((e) => e.chapter == name),
      ev = here || next[0],
      t = own ? [tel, tel, mail] : s.t;
    show(
      `<div class="hdr"><h3>${E(name)}<small>${own ? s.n : s.n + " contact"}</small></h3></div><div class="ct">${man ? `<p>${ic(MAN)}<span>${E(man)}, President</span></p>` : ""}${t[0] ? `<a href="tel:${t[1]}">${ic(TEL)}${E(t[0])}</a>` : ""}${t[2] ? `<a href="mailto:${t[2]}">${ic(MAIL)}${E(t[2])}</a>` : ""}</div>` +
        (ev
          ? `<a class="nxt" href="/events/${ev.slug}"><small>${here ? "Next event" : "Next event in " + s.n}</small><b>${E(ev.title)}</b><span>${day(ev.d)}${here ? "" : ", " + E(ev.chapter)}</span></a>`
          : `<a class="nxt" href="/events/upcoming-events"><b>Upcoming Events</b></a>`),
    );
  };
  /* the chapter's light under the pointer, once a state is open */
  const light = (e) => {
    if (!prj || sel < 0 || e.target.closest(".sw,input,label,h2")) return -1;
    let d = 20,
      k = -1;
    CH.forEach((c, i) => {
      if (c.far || c.s != sel) return;
      const q = prj(c.x, c.y),
        z = Math.hypot(q[0] - e.clientX, q[1] - e.clientY);
      if (z < d) {
        d = z;
        k = i;
      }
    });
    return k;
  };
  const pick = (k) => {
    at = -1;
    const s = C[k],
      t = s.t;
    $("q").value = "";
    mark(k);
    sel = k;
    city = -1;
    upd();
    hov(-1);
    open(
      `<div class="hdr"><h3>${s.n}<small>${nch(s)}</small></h3><img src="${pic(s)}" alt=""></div><div class="ct"><a href="tel:${t[1]}">${ic(TEL)}${E(t[0])}</a><a href="mailto:${t[2]}">${ic(MAIL)}${E(t[2])}</a>${t[3] ? `<p>${ic(PIN)}<span>${E(t[3])}</span></p>` : ""}</div>` +
        list(s.c),
    );
  };
  const sec = $("presence"),
    find = (e) => {
      if (
        !prj ||
        sel >= 0 ||
        city >= 0 ||
        e.target.closest(".sw,input,label,h2")
      )
        return -1;
      const x = e.clientX,
        y = e.clientY;
      let k = LP.findIndex(
        (q) => q && Math.abs(x - q[0]) < q[2] && Math.abs(y - q[1]) < 13,
      );
      if (k < 0) {
        let d = 24;
        CH.forEach((c) => {
          if (c.far) return;
          const q = prj(c.x, c.y),
            z = Math.hypot(q[0] - x, q[1] - y);
          if (z < d) {
            d = z;
            k = c.s;
          }
        });
      }
      return k;
    };
  sec.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType == "touch" || e.target.closest(".chips")) return;
      const k = find(e),
        l = light(e);
      sec.classList.toggle("pt", k >= 0 || l >= 0);
      if (sel >= 0 && !e.target.closest(".sw")) {
        const c = l >= 0 ? l : at;
        if (c != city) {
          city = c;
          kick();
        }
      }
      if (k != hs) hov(k);
    },
    { passive: true },
  );
  sec.addEventListener("pointerleave", () => hov(-1));
  sec.addEventListener("click", (e) => {
    const k = find(e);
    if (k >= 0) return pick(k);
    const l = light(e);
    if (l >= 0) {
      const c = CH[l];
      town(C[c.s].c.find((x) => x[0] == c.n)[1]);
    }
  });
  $("chips").addEventListener("pointerover", (e) => {
    const b = e.target.closest("button");
    if (b && e.pointerType != "touch") hov(+b.dataset.k);
  });
  $("chips").addEventListener("pointerleave", () => hov(-1));
  $("chips").addEventListener("focusin", (e) => {
    if (e.target.matches(":focus-visible")) hov(+e.target.dataset.k);
  });
  $("chips").addEventListener("focusout", () => hov(-1));
  const back = () => {
    const k = sel;
    sel = city = at = -1;
    mark(-1);
    $("q").value = "";
    open("");
    upd();
    $("chips").children[Math.max(0, k)].focus({ preventScroll: true });
  };
  $("chips").innerHTML = C.map(
    (s, i) => `<button data-k="${i}" aria-pressed="false">${s.n}</button>`,
  ).join("");
  $("chips").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) {
      pick(+b.dataset.k);
      $("res").querySelector(".bk").focus({ preventScroll: true });
    }
  };
  $("res").onclick = (e) => {
    const b = e.target.closest(".bk"),
      a = e.target.closest("[data-c]");
    if (b?.dataset.s) {
      pick(+b.dataset.s);
      $("res").querySelector(".bk").focus({ preventScroll: true });
    } else if (b) back();
    else if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      town(new URL(a.href).pathname);
    }
  };
  $("q").oninput = (e) => {
    const v = e.target.value.trim().toLowerCase();
    mark(-1);
    sel = city = at = -1;
    if (!v) {
      open("");
      return upd();
    }
    const r = C.flatMap((s) =>
      s.c
        .filter((c) => c[0].toLowerCase().includes(v))
        .map((c) => [c[0] + ", " + s.n, c[1]]),
    );
    if (r.length) city = CH.findIndex((c) => c.n == r[0][0].split(",")[0]);
    upd();
    open(
      `<h3>${r.length || "No"} ${r.length == 1 ? "match" : "matches"}</h3>` +
        (r.length
          ? list(r)
          : "<p>Try another spelling, or choose a state.</p>"),
    );
  };
  $("res").onmouseover = (e) => {
    const c = e.target.dataset?.c;
    if (c) {
      city = CH.findIndex((h) => h.n == c);
      kick();
    }
  };
  $("res").onmouseleave = () => {
    if (sel >= 0) {
      city = at;
      kick();
    }
  };
  near(
    document.querySelector(".tri"),
    () => {
      if (calm) return;
      const d = [...document.querySelectorAll("[data-n]")],
        s = performance.now(),
        f = (n) => {
          const k = 1 - Math.pow(1 - cl((n - s) / 1500), 4);
          d.forEach((x) => (x.textContent = Math.round(x.dataset.n * k)));
          k < 1 && requestAnimationFrame(f);
        };
      requestAnimationFrame(f);
    },
    "-5% 0px",
  );
  if (!calm) {
    $("path").classList.add("an");
    near($("path"), () => $("path").classList.add("in"), "-18% 0px");
  }
  /* ---------- events ---------- */
  const flow = $("flow"),
    fb = [...flow.children],
    ea = [...$("eds").children],
    db = [...$("days").querySelectorAll("button")];
  let ec = 0;
  const lay = (c) =>
    fb.forEach((b, i) => {
      const n = fb.length;
      let d = (((i - c) % n) + n) % n;
      if (d > n / 2) d -= n;
      const s = Math.sign(d),
        m = Math.abs(d);
      b.style.setProperty(
        "--x",
        s * (Math.min(m, 1) * 62 + Math.max(0, m - 1) * 30),
      );
      b.style.setProperty(
        "--z",
        -Math.min(m, 1) * 260 - Math.max(0, m - 1) * 140,
      );
      b.style.setProperty("--r", -s * Math.min(m, 1) * 42);
      b.style.setProperty("--l", Math.max(0.35, 1 - m * 0.22));
      b.style.setProperty("--o", cl(3.6 - m));
      b.style.zIndex = 20 - Math.round(m * 2);
    });
  const goE = (i) => {
    ec = ((i % fb.length) + fb.length) % fb.length;
    lay(ec);
    ea.forEach((a, k) => {
      a.classList.toggle("on", k == ec);
      a.inert = k != ec;
    });
    {
      const D = $("days"),
        b = db[ec];
      if (D.scrollWidth > D.clientWidth)
        D.scrollTo({
          left:
            b.offsetLeft - D.offsetLeft - (D.clientWidth - b.offsetWidth) / 2,
          behavior: calm ? "auto" : "smooth",
        });
    }
    db.forEach((a, k) => a.setAttribute("aria-current", k == ec));
  };
  goE(0);
  db.forEach((b, i) => (b.onclick = () => goE(i)));
  let dx = null,
    mvd = 0;
  fb.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (!mvd) goE(i);
      }),
  );
  flow.onpointerdown = (e) => {
    dx = e.clientX;
    mvd = 0;
  };
  addEventListener("pointermove", (e) => {
    if (dx === null) return;
    const d = e.clientX - dx;
    if (Math.abs(d) > 6) {
      mvd = 1;
      flow.classList.add("drag");
      lay(ec - d / (fb[0].offsetWidth * 0.6));
    }
  });
  const up = (e) => {
    if (dx === null) return;
    flow.classList.remove("drag");
    if (mvd) {
      const n = (e.clientX - dx) / (fb[0].offsetWidth * 0.6);
      goE(
        ec -
          (Math.abs(n) > 0.15
            ? Math.sign(n) * Math.max(1, Math.round(Math.abs(n)))
            : 0),
      );
    }
    dx = null;
    setTimeout(() => (mvd = 0), 80);
  };
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  $("days").onkeydown = flow.onkeydown = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) {
      e.preventDefault();
      goE(ec + d);
      (e.currentTarget == flow ? fb : db)[ec].focus({ preventScroll: true });
    }
  };
  /* ---------- deck of reasons ---------- */
  const wa = [...document.querySelectorAll(".ws article")],
    wi = [...document.querySelectorAll(".wp img")],
    why = (i) => {
      wa.forEach((x, k) => {
        x.classList.toggle("on", k == i);
        x.querySelector("button").setAttribute("aria-expanded", k == i);
      });
      wi.forEach((x, k) => x.classList.toggle("on", k == i));
    };
  why(0);
  wa.forEach((a, i) => (a.querySelector("button").onclick = () => why(i)));
  /* ---------- stories ---------- */
  const dl = $("dlg");
  let dc = 0;
  const story = (i) => {
    dc = (i + S.length) % S.length;
    const s = S[dc];
    dl.classList.toggle("np", !s.i);
    dl.querySelector(".ph").innerHTML = s.i
      ? `<img src="${window.IMG?.["p" + s.i] || ""}" alt="${E(s.n)}">`
      : "";
    const x = dl.querySelector(".sr2");
    x.innerHTML =
      `<h3 id="dn">${E(s.n)}</h3><p class="co">${E(s.b)}</p>` +
      s.t.map((t) => `<p>${E(t)}</p>`).join("");
    x.scrollTop = dl.scrollTop = 0;
  };
  $("wall").onclick = (e) => {
    const b = e.target.closest(".t");
    if (b) {
      story(+b.dataset.i);
      dl.showModal();
      $("nx").focus();
    }
  };
  $("pv").onclick = () => story(dc - 1);
  $("nx").onclick = () => story(dc + 1);
  $("cl").onclick = () => dl.close();
  dl.onclick = (e) => {
    e.target == dl && dl.close();
  };
  dl.onkeydown = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    d && story(dc + d);
  };
  const mv = (d) =>
    $("wall").scrollBy({
      left: d * innerWidth * 0.72,
      behavior: calm ? "auto" : "smooth",
    });
  $("sl").onclick = () => mv(-1);
  $("sr").onclick = () => mv(1);
  const sa = () => {
    const w = $("wall");
    $("sl").style.opacity = w.scrollLeft < 8 ? 0.45 : 1;
    $("sr").style.opacity =
      w.scrollLeft + w.clientWidth > w.scrollWidth - 8 ? 0.45 : 1;
  };
  $("wall").addEventListener("scroll", sa, { passive: true });
  sa();
  /* ---------- tilt ---------- */
  if (fine && !calm)
    document.querySelectorAll(".srv a,.m1").forEach((a) => {
      const t = a.querySelector(".mc") || a,
        k = t == a ? 5 : 16;
      a.onpointermove = (e) => {
        const r = a.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / t.offsetHeight;
        t.style.setProperty("--rx", (x - 0.5) * 2 * k);
        t.style.setProperty("--ry", cl(0.5 - y, -0.6, 0.6) * 2 * k);
        t.style.setProperty("--mx", x * 100 + "%");
        t.style.setProperty("--my", y * 100 + "%");
      };
      a.onpointerleave = () =>
        ["--rx", "--ry"].forEach((p) => t.style.removeProperty(p));
    });
  if (!calm) {
    $("cards").classList.add("an");
    near($("cards"), () => $("cards").classList.add("in"), "-22% 0px");
  }
  /* ---------- menu: mark the section on screen ---------- */
  const na = [...document.querySelectorAll('.top nav a[href^="#"]')],
    ob = new IntersectionObserver(
      (x) =>
        x.forEach((y) =>
          na
            .find((a) => a.hash == "#" + y.target.id)
            ?.classList.toggle("on", y.isIntersecting),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
  na.forEach((a) => ob.observe(document.querySelector(a.hash)));
}
dispatchEvent(new Event("rifah-images"));
