'use strict';
/* Menda — catálogo, gusto y recomendaciones.
   Todo dato externo (APIs, CSV) se escapa antes de entrar en el DOM. */
const KIND = {F:'Película', S:'Serie', M:'Álbum', B:'Libro', P:'Pódcast', D:'Documental'};
const KINDS = ['F','S','M','B','P','D'];
const COL = ['#8e3b46','#1f4e79','#2f6b57','#5b3f8c','#8a5a2b'];
const W = {love:2, like:1, seen:0, no:-1, hide:-2};
const PAGE = 60;

const CATALOG = `F|Parasite|2019|sátira,clase social,humor negro,tensión
F|The Square|2017|sátira,incomodidad,arte,clase social
F|Toni Erdmann|2016|incomodidad,familia,humor negro,trabajo
F|Synecdoche, New York|2008|filosofía,poco convencional,identidad,arte
F|Nightcrawler|2014|medios,tensión,sátira,obsesión
F|Spirited Away|2001|fantasía,identidad,asombro,familia
S|Nathan for You|2013|incomodidad,poco convencional,conducta humana,humor negro
S|Fleabag|2016|incomodidad,humor negro,familia,intimidad
S|Severance|2022|trabajo,identidad,misterio,filosofía
S|The Rehearsal|2022|poco convencional,conducta humana,incomodidad,identidad
D|The Act of Killing|2012|investigación,poco convencional,conducta humana,política
D|Man on Wire|2008|obsesión,asombro,tensión
D|The Thin Blue Line|1988|investigación,crimen,poco convencional
D|HyperNormalisation|2016|política,medios,filosofía
M|OK Computer Radiohead|1997|alienación,tecnología,melancolía
M|To Pimp a Butterfly Kendrick Lamar|2015|clase social,política,identidad
M|El mal querer Rosalía|2018|intimidad,identidad,arte,tradición
M|Currents Tame Impala|2015|identidad,melancolía,asombro
M|Kind of Blue Miles Davis|1959|calma,arte,asombro
B|The Stranger|1942|filosofía,alienación,crimen
B|In Cold Blood|1966|investigación,crimen,conducta humana
B|Nineteen Eighty-Four|1949|política,tecnología,medios,tensión
B|Ficciones|1944|poco convencional,filosofía,misterio,asombro
B|Never Let Me Go|2005|melancolía,identidad,tecnología,intimidad
B|Bullshit Jobs|2018|trabajo,clase social,sátira,conducta humana
P|Serial|2014|investigación,crimen,misterio
P|Radiolab|2002|asombro,investigación,filosofía
P|Search Engine|2023|tecnología,investigación,conducta humana
F|El espíritu de la colmena|1973|familia,fantasía,misterio
F|Cría cuervos|1976|familia,intimidad,política
F|Amanece, que no es poco|1989|humor negro,poco convencional,sátira
F|Mujeres al borde de un ataque de nervios|1988|humor negro,sátira,intimidad
F|Todo sobre mi madre|1999|familia,intimidad,identidad
F|Hable con ella|2002|intimidad,identidad,misterio
F|La mala educación|2004|identidad,misterio,crimen
F|Volver|2006|familia,intimidad,crimen
F|El laberinto del fauno|2006|fantasía,tensión,familia
F|Celda 211|2009|tensión,política,crimen
F|El reino|2018|política,crimen,tensión
F|Magical Girl|2014|tensión,crimen,poco convencional
F|Verano 1993|2017|familia,intimidad,melancolía
F|Alcarràs|2022|familia,trabajo,tradición
F|As bestas|2022|tensión,tradición,crimen
F|Ocho apellidos vascos|2014|humor negro,sátira,tradición
F|El día de la bestia|1995|humor negro,poco convencional,tensión
F|La comunidad|2000|humor negro,sátira,crimen
F|Los santos inocentes|1984|clase social,tradición,tensión
F|El verdugo|1963|humor negro,clase social,sátira
F|Bienvenido, Mister Marshall|1953|sátira,tradición,clase social
F|Viridiana|1961|sátira,filosofía,tradición
F|El ángel exterminador|1962|poco convencional,sátira,filosofía
F|Los olvidados|1950|clase social,crimen,tensión
F|Y tu mamá también|2001|intimidad,identidad,clase social
F|El secreto de sus ojos|2009|crimen,investigación,intimidad
F|Relatos salvajes|2014|humor negro,tensión,sátira
F|Nueve reinas|2000|crimen,humor negro,tensión
F|La historia oficial|1985|política,clase social,investigación
F|Amores perros|2000|crimen,tensión,clase social
F|Mar adentro|2004|intimidad,filosofía,familia
F|Biutiful|2010|clase social,melancolía,intimidad
F|Dolor y gloria|2019|identidad,intimidad,arte
F|Madres paralelas|2021|familia,política,intimidad
F|La isla mínima|2014|crimen,política,misterio
F|Tarde para la ira|2016|crimen,tensión,clase social
F|Que Dios nos perdone|2016|crimen,tensión,conducta humana
F|Abre los ojos|1997|identidad,misterio,tecnología
F|Los amantes del círculo polar|1998|intimidad,melancolía,misterio
F|El bola|2000|clase social,familia,tensión
F|Te doy mis ojos|2003|intimidad,tensión,clase social
F|Azuloscurocasinegro|2006|familia,clase social,intimidad
F|La trinchera infinita|2019|política,familia,tensión
F|Mientras dure la guerra|2019|política,tradición,tensión
F|El método|2005|trabajo,tensión,sátira
F|Balada triste de trompeta|2010|poco convencional,humor negro,tensión
F|Grupo 7|2012|crimen,tensión,política
F|No habrá paz para los malvados|2011|crimen,tensión,política
F|El desconocido|2015|tensión,crimen,familia
F|Cinco metros cuadrados|2011|clase social,intimidad,tensión
F|The Godfather|1972|familia,crimen,tradición
F|The Godfather Part II|1974|familia,crimen,identidad
F|Apocalypse Now|1979|tensión,política,obsesión
F|Taxi Driver|1976|alienación,obsesión,intimidad
F|Raging Bull|1980|obsesión,tensión,intimidad
F|Goodfellas|1990|crimen,clase social,obsesión
F|2001: A Space Odyssey|1968|tecnología,asombro,filosofía
F|A Clockwork Orange|1971|política,poco convencional,conducta humana
F|Barry Lyndon|1975|clase social,sátira,tradición
F|The Shining|1980|tensión,misterio,familia
F|Eyes Wide Shut|1999|intimidad,misterio,obsesión
F|Chinatown|1974|crimen,misterio,política
F|Rear Window|1954|tensión,misterio,medios
F|North by Northwest|1959|tensión,misterio,humor negro
F|Citizen Kane|1941|medios,obsesión,identidad
F|Some Like It Hot|1959|humor negro,sátira,identidad
F|The Apartment|1960|trabajo,intimidad,sátira
F|12 Angry Men|1957|tensión,conducta humana,clase social
F|To Kill a Mockingbird|1962|clase social,conducta humana,familia
F|Once Upon a Time in the West|1968|tensión,tradición,asombro
F|The Good, the Bad and the Ugly|1966|tensión,humor negro,tradición
F|Blade Runner|1982|tecnología,identidad,melancolía
F|Alien|1979|tensión,asombro,misterio
F|Mad Max: Fury Road|2015|tensión,asombro,política
F|Die Hard|1988|tensión,humor negro
F|Heat|1995|crimen,obsesión,tensión
F|Se7en|1995|crimen,misterio,tensión
F|Fight Club|1999|alienación,identidad,sátira
F|The Matrix|1999|tecnología,identidad,filosofía
F|Memento|2000|misterio,poco convencional,identidad
F|Inception|2010|misterio,tecnología,asombro
F|Interstellar|2014|asombro,tecnología,familia
F|Pulp Fiction|1994|crimen,humor negro,poco convencional
F|Reservoir Dogs|1992|crimen,tensión,humor negro
F|Jackie Brown|1997|crimen,humor negro,identidad
F|Kill Bill: Vol. 1|2003|tensión,arte,poco convencional
F|Inglourious Basterds|2009|tensión,humor negro,política
F|Once Upon a Time in Hollywood|2019|medios,melancolía,humor negro
F|No Country for Old Men|2007|tensión,crimen,filosofía
F|Fargo|1996|crimen,humor negro,tensión
F|The Big Lebowski|1998|humor negro,poco convencional,calma
F|Barton Fink|1991|arte,humor negro,alienación
F|A Serious Man|2009|filosofía,humor negro,familia
F|Inside Llewyn Davis|2013|melancolía,arte,trabajo
F|There Will Be Blood|2007|obsesión,política,tensión
F|Boogie Nights|1997|medios,clase social,obsesión
F|Phantom Thread|2017|arte,intimidad,obsesión
F|Punch-Drunk Love|2002|intimidad,melancolía,poco convencional
F|Blue Velvet|1986|misterio,poco convencional,tensión
F|Eraserhead|1977|poco convencional,tensión,alienación
F|In the Mood for Love|2000|intimidad,melancolía,arte
F|Chungking Express|1994|intimidad,melancolía,poco convencional
F|Fallen Angels|1995|alienación,intimidad,poco convencional
F|Oldboy|2003|tensión,crimen,poco convencional
F|Memories of Murder|2003|crimen,investigación,tensión
F|The Handmaiden|2016|intimidad,identidad,misterio
F|Decision to Leave|2022|misterio,intimidad,crimen
F|Poetry|2010|arte,familia,melancolía
F|Secret Sunshine|2007|melancolía,familia,filosofía
F|Still Walking|2008|familia,tradición,melancolía
F|Drive My Car|2021|intimidad,arte,melancolía
F|Perfect Days|2023|calma,trabajo,melancolía
F|Seven Samurai|1954|tensión,tradición,conducta humana
F|Rashomon|1950|misterio,poco convencional,conducta humana
F|Ikiru|1952|trabajo,filosofía,melancolía
F|Tokyo Story|1953|familia,tradición,melancolía
F|Late Spring|1949|familia,tradición,intimidad
F|Woman in the Dunes|1964|poco convencional,alienación,tensión
F|Kagemusha|1980|política,tradición,tensión
F|Princess Mononoke|1997|fantasía,política,tradición
F|My Neighbor Totoro|1988|familia,fantasía,calma
F|Grave of the Fireflies|1988|familia,tensión,melancolía
F|Ghost in the Shell|1995|tecnología,identidad,filosofía
F|Perfect Blue|1997|identidad,tensión,medios
F|Your Name|2016|intimidad,fantasía,asombro
F|Weathering with You|2019|intimidad,fantasía,asombro
F|The Wind Rises|2013|arte,trabajo,melancolía
F|The 400 Blows|1959|familia,identidad,melancolía
F|Le Samouraï|1967|crimen,calma,alienación
F|Rififi|1955|crimen,tensión,arte
F|Army of Shadows|1969|política,tensión,tradición
F|The Wages of Fear|1953|tensión,clase social,obsesión
F|Diabolique|1955|misterio,tensión,crimen
F|Playtime|1967|poco convencional,sátira,arte
F|Mon Oncle|1958|humor negro,sátira,tradición
F|The Discreet Charm of the Bourgeoisie|1972|sátira,poco convencional,clase social
F|Belle de Jour|1967|intimidad,identidad,poco convencional
F|Le Fabuleux Destin d'Amélie Poulain|2001|intimidad,asombro,fantasía
F|The Intouchables|2011|humor negro,clase social,intimidad
F|La Haine|1995|clase social,política,tensión
F|Portrait of a Lady on Fire|2019|intimidad,arte,identidad
F|Titane|2021|poco convencional,tensión,identidad
F|Enter the Void|2009|poco convencional,asombro,alienación
F|The City of Lost Children|1995|fantasía,poco convencional,misterio
F|Delicatessen|1991|humor negro,fantasía,sátira
F|Au Revoir les Enfants|1987|familia,política,intimidad
F|The Piano Teacher|2001|intimidad,obsesión,arte
F|Blue Is the Warmest Colour|2013|intimidad,identidad,melancolía
F|Amour|2012|intimidad,familia,melancolía
F|8½|1963|arte,poco convencional,identidad
F|La Dolce Vita|1960|medios,sátira,clase social
F|La Strada|1954|melancolía,tradición,intimidad
F|Nights of Cabiria|1957|melancolía,intimidad,tradición
F|Bicycle Thieves|1948|clase social,familia,tensión
F|Umberto D.|1952|clase social,melancolía,familia
F|The Leopard|1963|tradición,política,clase social
F|Investigation of a Citizen Above Suspicion|1970|política,crimen,sátira
F|The Conformist|1970|política,identidad,arte
F|Suspiria|1977|tensión,arte,poco convencional
F|Deep Red|1975|crimen,misterio,tensión
F|The Great Beauty|2013|arte,melancolía,sátira
F|Life Is Beautiful|1997|familia,humor negro,tensión
F|Il Divo|2008|política,crimen,sátira
F|A Special Day|1977|intimidad,política,familia
F|Nosferatu|1922|tensión,fantasía,misterio
F|The Cabinet of Dr. Caligari|1920|poco convencional,misterio,fantasía
F|Wings of Desire|1987|filosofía,melancolía,intimidad
F|Paris, Texas|1984|melancolía,alienación,intimidad
F|Aguirre, the Wrath of God|1972|obsesión,asombro,tensión
F|Fitzcarraldo|1982|obsesión,arte,asombro
F|The Lives of Others|2006|política,tensión,conducta humana
F|Good Bye, Lenin!|2003|humor negro,política,familia
F|Run Lola Run|1998|tensión,poco convencional,tecnología
F|The White Ribbon|2009|política,tradición,misterio
F|Another Round|2020|trabajo,intimidad,humor negro
F|Festen|1998|familia,tensión,poco convencional
F|The Seventh Seal|1957|filosofía,tradición,misterio
F|Scenes from a Marriage|1973|intimidad,familia,tensión
F|Cries and Whispers|1972|intimidad,familia,arte
F|Autumn Sonata|1978|familia,intimidad,arte
F|The Cranes Are Flying|1957|tensión,intimidad,política
F|Son of Saul|2015|tensión,política,arte
F|The Turin Horse|2011|poco convencional,melancolía,filosofía
F|Werckmeister Harmonies|2000|poco convencional,filosofía,misterio
F|The Long Good Friday|1980|crimen,política,tensión
F|Sexy Beast|2000|crimen,tensión,humor negro
F|Trainspotting|1996|alienación,clase social,humor negro
F|Shallow Grave|1994|crimen,humor negro,tensión
F|28 Days Later|2002|tensión,tecnología,misterio
F|Hot Fuzz|2007|humor negro,sátira,crimen
F|Shaun of the Dead|2004|humor negro,tensión,sátira
F|The Lobster|2015|sátira,poco convencional,intimidad
F|Kill List|2011|tensión,misterio,poco convencional
F|A Field in England|2013|poco convencional,misterio,arte
F|The Florida Project|2017|clase social,familia,intimidad
F|Frances Ha|2012|intimidad,identidad,humor negro
F|Marriage Story|2019|familia,intimidad,tensión
F|La La Land|2016|arte,melancolía,intimidad
F|Get Out|2017|tensión,sátira,clase social
F|Midsommar|2019|tensión,tradición,poco convencional
F|Everything Everywhere All at Once|2022|poco convencional,familia,asombro
F|Uncut Gems|2019|tensión,obsesión,crimen
F|Good Time|2017|tensión,crimen,alienación
F|Call Me by Your Name|2017|intimidad,identidad,arte
F|Aftersun|2022|familia,melancolía,intimidad
F|The Zone of Interest|2023|política,tensión,arte
F|Anatomy of a Fall|2023|crimen,familia,misterio
F|Snowpiercer|2013|clase social,tensión,tecnología
F|Okja|2017|sátira,clase social,familia
F|Children of Men|2006|política,tensión,asombro
F|The Lord of the Rings: The Fellowship of the Ring|2001|fantasía,asombro,tradición
F|The Lord of the Rings: The Return of the King|2003|fantasía,tensión,asombro
F|Harry Potter and the Prisoner of Azkaban|2004|fantasía,familia,misterio
F|The Social Network|2010|tecnología,trabajo,medios
F|Moneyball|2011|trabajo,obsesión,investigación
F|All the President's Men|1976|investigación,medios,política
F|Michael Clayton|2007|trabajo,crimen,tensión
F|Margin Call|2011|trabajo,clase social,tensión
F|The Big Short|2015|sátira,clase social,trabajo
F|Glengarry Glen Ross|1992|trabajo,tensión,sátira
F|Broadcast News|1987|medios,trabajo,intimidad
F|Being John Malkovich|1999|poco convencional,identidad,arte
F|Eternal Sunshine of the Spotless Mind|2004|intimidad,identidad,melancolía
F|The Truman Show|1998|medios,identidad,sátira
F|Gone Girl|2014|medios,crimen,misterio
F|Sicario|2015|tensión,política,crimen
F|Nocturnal Animals|2016|arte,tensión,intimidad
F|American Psycho|2000|sátira,identidad,crimen
F|Donnie Darko|2001|poco convencional,misterio,identidad
F|Requiem for a Dream|2000|obsesión,alienación,tensión
F|Boyhood|2014|familia,melancolía,identidad
F|Before Sunrise|1995|intimidad,melancolía,arte
F|Before Sunset|2004|intimidad,melancolía,arte
F|Before Midnight|2013|intimidad,familia,tensión
F|Lost in Translation|2003|alienación,intimidad,melancolía
F|Moonrise Kingdom|2012|fantasía,familia,humor negro
F|The Grand Budapest Hotel|2014|humor negro,arte,sátira
F|The Royal Tenenbaums|2001|familia,humor negro,melancolía
F|Asteroid City|2023|poco convencional,arte,medios
F|Toy Story|1995|familia,asombro,identidad
F|Finding Nemo|2003|familia,asombro,tensión
F|The Incredibles|2004|familia,tensión,humor negro
F|Inside Out|2015|identidad,familia,filosofía
F|Shrek|2001|sátira,fantasía,humor negro
F|The Lion King|1994|familia,tradición,tensión
F|Spider-Man: Into the Spider-Verse|2018|identidad,asombro,familia
F|Waltz with Bashir|2008|política,tensión,arte
F|The Triplets of Belleville|2003|poco convencional,humor negro,arte
F|Elite Squad|2007|crimen,política,tensión
F|Bacurau|2019|política,poco convencional,tensión
F|A Separation|2011|familia,clase social,tensión
F|About Elly|2009|misterio,familia,tensión
F|Taste of Cherry|1997|filosofía,calma,melancolía
F|The Wind Will Carry Us|1999|calma,filosofía,tradición
F|Theeb|2014|tensión,tradición,asombro
F|Wadjda|2012|familia,tradición,identidad
F|Paradise Now|2005|política,tensión,intimidad
F|Incendies|2010|familia,política,tensión
F|Mommy|2014|familia,intimidad,tensión
F|Laurence Anyways|2012|identidad,intimidad,arte
F|C.R.A.Z.Y.|2005|familia,identidad,tradición
F|4 Months, 3 Weeks and 2 Days|2007|tensión,política,intimidad
F|The Death of Mr. Lazarescu|2005|clase social,humor negro,melancolía
F|Sieranevada|2016|familia,humor negro,poco convencional
F|Tokyo Godfathers|2003|familia,humor negro,calma
F|Millennium Actress|2001|arte,melancolía,medios
F|Wolf Children|2012|familia,fantasía,melancolía
F|The Tale of the Princess Kaguya|2013|tradición,fantasía,arte
F|Only Yesterday|1991|melancolía,intimidad,tradición
F|Kiki's Delivery Service|1989|familia,calma,fantasía
F|Whisper of the Heart|1995|arte,intimidad,melancolía
F|The Boy and the Heron|2023|fantasía,familia,misterio
F|Suzume|2022|asombro,intimidad,fantasía
F|Tampopo|1985|humor negro,tradición,arte
S|The Sopranos|1999|familia,crimen,conducta humana
S|The Wire|2002|crimen,clase social,política
S|Breaking Bad|2008|crimen,tensión,identidad
S|Better Call Saul|2015|crimen,trabajo,identidad
S|Mad Men|2007|trabajo,identidad,medios
S|The Leftovers|2014|filosofía,misterio,melancolía
S|Lost|2004|misterio,asombro,poco convencional
S|Deadwood|2004|tradición,política,tensión
S|Rome|2005|política,tradición,tensión
S|The Shield|2002|crimen,política,tensión
S|Six Feet Under|2001|familia,intimidad,filosofía
S|Oz|1997|tensión,conducta humana,clase social
S|Homicide: Life on the Street|1993|crimen,investigación,conducta humana
S|Twin Peaks|1990|misterio,poco convencional,humor negro
S|The X-Files|1993|misterio,tecnología,poco convencional
S|Fringe|2008|tecnología,misterio,asombro
S|Battlestar Galactica|2004|tecnología,política,tensión
S|Star Trek: The Next Generation|1987|tecnología,filosofía,asombro
S|The Twilight Zone|1959|poco convencional,filosofía,misterio
S|Black Mirror|2011|tecnología,sátira,tensión
S|Succession|2018|familia,trabajo,sátira
S|Barry|2018|crimen,humor negro,identidad
S|Killing Eve|2018|tensión,identidad,humor negro
S|The Crown|2016|política,tradición,medios
S|Chernobyl|2019|política,tensión,investigación
S|The Terror|2018|tensión,misterio,asombro
S|Mindhunter|2017|crimen,investigación,conducta humana
S|True Detective|2014|crimen,misterio,filosofía
S|Sharp Objects|2018|familia,misterio,intimidad
S|Big Little Lies|2017|familia,misterio,clase social
S|The Night Of|2016|crimen,política,tensión
S|Ozark|2017|crimen,familia,tensión
S|Narcos|2015|crimen,política,medios
S|Peaky Blinders|2013|crimen,familia,tradición
S|Sherlock|2010|misterio,investigación,humor negro
S|Luther|2010|crimen,tensión,conducta humana
S|Broadchurch|2013|crimen,investigación,intimidad
S|Happy Valley|2014|crimen,tensión,clase social
S|Line of Duty|2012|crimen,investigación,tensión
S|Bodyguard|2018|tensión,política,crimen
S|Slow Horses|2022|trabajo,sátira,tensión
S|The Thick of It|2005|política,sátira,trabajo
S|Veep|2012|política,sátira,humor negro
S|Yes Minister|1980|política,sátira,trabajo
S|Blackadder|1983|humor negro,sátira,tradición
S|Fawlty Towers|1975|humor negro,trabajo,incomodidad
S|The Office (US)|2005|trabajo,incomodidad,humor negro
S|Parks and Recreation|2009|trabajo,sátira,calma
S|Community|2009|humor negro,poco convencional,familia
S|30 Rock|2006|medios,sátira,trabajo
S|Arrested Development|2003|familia,sátira,humor negro
S|Curb Your Enthusiasm|2000|incomodidad,humor negro,sátira
S|Seinfeld|1989|humor negro,incomodidad,conducta humana
S|It's Always Sunny in Philadelphia|2005|humor negro,poco convencional,conducta humana
S|Atlanta|2016|clase social,humor negro,identidad
S|Girls|2012|intimidad,identidad,incomodidad
S|Insecure|2016|intimidad,identidad,humor negro
S|Master of None|2015|intimidad,identidad,incomodidad
S|BoJack Horseman|2014|melancolía,identidad,medios
S|Rick and Morty|2013|poco convencional,sátira,tecnología
S|South Park|1997|sátira,poco convencional,medios
S|The Simpsons|1989|sátira,familia,humor negro
S|Futurama|1999|tecnología,sátira,humor negro
S|Gravity Falls|2012|misterio,familia,humor negro
S|Over the Garden Wall|2014|fantasía,misterio,calma
S|Cowboy Bebop|1998|alienación,arte,melancolía
S|Neon Genesis Evangelion|1995|identidad,tecnología,filosofía
S|Serial Experiments Lain|1998|tecnología,alienación,poco convencional
S|Monster|2004|crimen,misterio,conducta humana
S|Fullmetal Alchemist: Brotherhood|2009|familia,asombro,tradición
S|Attack on Titan|2013|tensión,política,asombro
S|Vinland Saga|2019|tradición,tensión,identidad
S|Dark|2017|misterio,tecnología,familia
S|Babylon Berlin|2017|política,tradición,misterio
S|Deutschland 83|2015|política,tensión,tradición
S|Borgen|2010|política,trabajo,sátira
S|Occupied|2015|política,tensión,tradición
S|La casa de papel|2017|crimen,tensión,clase social
S|Élite|2018|clase social,misterio,intimidad
S|Vis a vis|2015|tensión,clase social,intimidad
S|El ministerio del tiempo|2015|tradición,humor negro,asombro
S|Cuéntame cómo pasó|2001|familia,tradición,política
S|Aquí no hay quien viva|2003|humor negro,sátira,clase social
S|Crematorio|2011|política,crimen,clase social
S|Antidisturbios|2020|tensión,política,clase social
S|Patria|2020|política,familia,tensión
S|Veneno|2020|identidad,medios,intimidad
S|Paquita Salas|2016|medios,sátira,humor negro
S|Machos Alfa|2022|sátira,intimidad,humor negro
S|La que se avecina|2007|humor negro,sátira,clase social
S|Fariña|2018|crimen,medios,política
S|The Bear|2022|trabajo,familia,tensión
S|Silo|2023|misterio,tecnología,clase social
S|Beef|2023|tensión,humor negro,clase social
S|Station Eleven|2021|arte,melancolía,asombro
S|How To with John Wilson|2020|poco convencional,conducta humana,medios
S|Documentary Now!|2015|sátira,medios,humor negro
S|I Think You Should Leave|2019|incomodidad,poco convencional,humor negro
S|Detectorists|2014|calma,humor negro,tradición
S|This Country|2017|incomodidad,clase social,humor negro
S|Catastrophe|2015|intimidad,humor negro,incomodidad
S|Normal People|2020|intimidad,melancolía,identidad
S|Sex Education|2019|intimidad,humor negro,identidad
S|Euphoria|2019|identidad,tensión,intimidad
S|The Young Pope|2016|política,filosofía,arte
S|My Brilliant Friend|2018|intimidad,clase social,arte
S|Gomorrah|2014|crimen,clase social,tensión
S|ZeroZeroZero|2019|crimen,tensión,política
S|The Haunting of Hill House|2018|familia,misterio,tensión
S|Midnight Mass|2021|filosofía,misterio,tensión
S|The Fall|2013|crimen,tensión,conducta humana
S|Top of the Lake|2013|crimen,misterio,intimidad
S|Rectify|2013|melancolía,familia,filosofía
S|The Americans|2013|política,tensión,familia
S|Homeland|2011|tensión,política,identidad
S|24|2001|tensión,política,tecnología
S|The West Wing|1999|política,trabajo,filosofía
S|Band of Brothers|2001|tensión,tradición,conducta humana
S|Generation Kill|2008|tensión,política,conducta humana
S|The Pacific|2010|tensión,tradición,conducta humana
D|The Mechanical Universe|1985|tecnología,filosofía,asombro
D|Chef's Table|2015|arte,trabajo,obsesión
D|Ugly Delicious|2018|tradición,investigación,arte
D|Somebody Feed Phil|2018|calma,asombro,tradición
D|Anthony Bourdain: Parts Unknown|2013|tradición,investigación,conducta humana
D|Free Solo|2018|obsesión,asombro,tensión
M|The Dark Side of the Moon Pink Floyd|1973|alienación,asombro,melancolía
M|Wish You Were Here Pink Floyd|1975|melancolía,alienación,arte
M|The Wall Pink Floyd|1979|alienación,arte,política
M|Abbey Road The Beatles|1969|arte,calma,tradición
M|Sgt. Pepper's Lonely Hearts Club Band The Beatles|1967|poco convencional,arte,asombro
M|Highway 61 Revisited Bob Dylan|1965|poco convencional,política,arte
M|Blood on the Tracks Bob Dylan|1975|melancolía,intimidad,identidad
M|What's Going On Marvin Gaye|1971|política,clase social,arte
M|Innervisions Stevie Wonder|1973|arte,identidad,asombro
M|Songs in the Key of Life Stevie Wonder|1976|arte,asombro,familia
M|A Love Supreme John Coltrane|1965|arte,filosofía,asombro
M|Giant Steps John Coltrane|1960|arte,tensión,asombro
M|Bitches Brew Miles Davis|1970|poco convencional,arte,tensión
M|In a Silent Way Miles Davis|1969|calma,arte,asombro
M|The Köln Concert Keith Jarrett|1975|calma,arte,intimidad
M|Head Hunters Herbie Hancock|1973|arte,asombro,calma
M|The Black Saint and the Sinner Lady Charles Mingus|1963|arte,tensión,filosofía
M|Astral Weeks Van Morrison|1968|melancolía,asombro,intimidad
M|Sunday at the Village Vanguard Bill Evans|1961|calma,arte,intimidad
M|Such Sweet Thunder Duke Ellington|1957|arte,tradición,humor negro
M|Pastel Blues Nina Simone|1965|melancolía,intimidad,tradición
M|Otis Blue Otis Redding|1965|intimidad,arte,tradición
M|I Never Loved a Man the Way I Love You Aretha Franklin|1967|intimidad,arte,identidad
M|London Calling The Clash|1979|política,tensión,clase social
M|Never Mind the Bollocks, Here's the Sex Pistols Sex Pistols|1977|tensión,sátira,política
M|Unknown Pleasures Joy Division|1979|alienación,melancolía,tensión
M|The Queen Is Dead The Smiths|1986|humor negro,melancolía,sátira
M|Hatful of Hollow The Smiths|1984|melancolía,intimidad,humor negro
M|Automatic for the People R.E.M.|1992|melancolía,intimidad,arte
M|Nevermind Nirvana|1991|alienación,tensión,identidad
M|In Utero Nirvana|1993|tensión,alienación,identidad
M|Kid A Radiohead|2000|tecnología,alienación,poco convencional
M|In Rainbows Radiohead|2007|intimidad,melancolía,arte
M|A Moon Shaped Pool Radiohead|2016|melancolía,alienación,arte
M|Heaven or Las Vegas Cocteau Twins|1990|asombro,arte,calma
M|Spiderland Slint|1991|tensión,alienación,poco convencional
M|Ágætis byrjun Sigur Rós|1999|asombro,calma,arte
M|Homogenic Björk|1997|poco convencional,arte,identidad
M|Vespertine Björk|2001|intimidad,arte,calma
M|Blue Lines Massive Attack|1991|calma,intimidad,arte
M|Maxinquaye Tricky|1995|alienación,tensión,intimidad
M|Selected Ambient Works 85-92 Aphex Twin|1992|calma,tecnología,asombro
M|Richard D. James Album Aphex Twin|1996|tecnología,poco convencional,tensión
M|Syro Aphex Twin|2014|tecnología,poco convencional,arte
M|Another Green World Brian Eno|1975|arte,asombro,calma
M|Station to Station David Bowie|1976|arte,alienación,tensión
M|The Rise and Fall of Ziggy Stardust and the Spiders from Mars David Bowie|1972|fantasía,arte,identidad
M|Hounds of Love Kate Bush|1985|arte,poco convencional,intimidad
M|Purple Rain Prince|1984|arte,identidad,asombro
M|Sign o' the Times Prince|1987|arte,poco convencional,identidad
M|Off the Wall Michael Jackson|1979|arte,calma,asombro
M|Back to Black Amy Winehouse|2006|melancolía,intimidad,tradición
M|good kid, m.A.A.d city Kendrick Lamar|2012|clase social,crimen,identidad
M|DAMN. Kendrick Lamar|2017|política,identidad,tensión
M|My Beautiful Dark Twisted Fantasy Kanye West|2010|arte,identidad,asombro
M|The College Dropout Kanye West|2004|arte,identidad,humor negro
M|The Miseducation of Lauryn Hill Lauryn Hill|1998|identidad,familia,arte
M|MTV Unplugged No. 2.0 Lauryn Hill|2002|intimidad,arte,filosofía
M|Illmatic Nas|1994|crimen,clase social,identidad
M|Enter the Wu-Tang (36 Chambers) Wu-Tang Clan|1993|crimen,arte,tensión
M|Aquemini OutKast|1998|arte,poco convencional,identidad
M|The Marshall Mathers LP Eminem|2000|tensión,humor negro,identidad
M|Channel Orange Frank Ocean|2012|intimidad,melancolía,arte
M|Demon Days Gorillaz|2005|sátira,tecnología,medios
M|The Suburbs Arcade Fire|2010|melancolía,familia,clase social
M|Is This It The Strokes|2001|calma,identidad,arte
M|The Lonesome Crowded West Modest Mouse|1997|alienación,melancolía,poco convencional
M|Pinkerton Weezer|1996|intimidad,incomodidad,melancolía
M|Weezer (Blue Album) Weezer|1994|calma,humor negro,arte
M|Either/Or Elliott Smith|1997|melancolía,intimidad,arte
M|Carrie & Lowell Sufjan Stevens|2015|melancolía,familia,intimidad
M|For Emma, Forever Ago Bon Iver|2007|melancolía,calma,intimidad
M|Yankee Hotel Foxtrot Wilco|2002|poco convencional,melancolía,arte
M|The Magnolia Electric Co. Songs: Ohia|2003|melancolía,intimidad,tradición
M|Fleet Foxes Fleet Foxes|2008|tradición,calma,asombro
M|Helplessness Blues Fleet Foxes|2011|melancolía,tradición,identidad
M|I'm Wide Awake, It's Morning Bright Eyes|2005|política,melancolía,intimidad
M|The Glow, Pt. 2 The Microphones|2001|poco convencional,asombro,melancolía
M|Have One on Me Joanna Newsom|2010|arte,tradición,intimidad
M|To Be Kind Swans|2014|tensión,poco convencional,arte
M|Untrue Burial|2007|alienación,melancolía,tecnología
M|Untilted Autechre|2005|tecnología,poco convencional,tensión
M|Cosmogramma Flying Lotus|2010|poco convencional,asombro,tecnología
M|There Is Love in You Four Tet|2010|calma,arte,intimidad
M|Play Moby|1999|calma,medios,melancolía
M|Moon Safari Air|1998|calma,asombro,intimidad
M|Premiers Symptômes Air|1997|calma,arte,asombro
M|Random Access Memories Daft Punk|2013|arte,asombro,medios
M|Alive 2007 Daft Punk|2007|asombro,arte,tecnología
M|Hurry Up, We're Dreaming M83|2011|asombro,melancolía,arte
M|The Fat of the Land The Prodigy|1997|tensión,tecnología,arte
M|Fever Ray Fever Ray|2009|poco convencional,alienación,arte
M|Silent Shout The Knife|2006|tecnología,poco convencional,alienación
M|The xx The xx|2009|intimidad,calma,melancolía
M|In Colour Jamie xx|2015|arte,calma,melancolía
M|In Waves Jamie xx|2024|calma,arte,melancolía
M|Stranger in the Alps Phoebe Bridgers|2017|melancolía,intimidad,arte
M|Pure Heroine Lorde|2013|identidad,melancolía,arte
M|evermore Taylor Swift|2020|melancolía,tradición,intimidad
M|Un Verano Sin Ti Bad Bunny|2022|calma,arte,asombro
M|YHLQMDLG Bad Bunny|2020|arte,identidad,calma
M|Motomami Rosalía|2022|poco convencional,arte,identidad
M|El Madrileño C. Tangana|2021|tradición,arte,intimidad
M|Una Semana en el Motor de un Autobús Los Planetas|1998|melancolía,arte,identidad
M|Descanso Dominical Mecano|1988|arte,melancolía,calma
M|Bailar en la Cueva Jorge Drexler|2014|arte,identidad,calma
M|Revés/Yo Soy Café Tacvba|1999|arte,poco convencional,asombro
M|Signos Soda Stereo|1986|arte,tensión,identidad
M|Bocanada Gustavo Cerati|1999|arte,melancolía,asombro
M|El Amor Después del Amor Fito Páez|1992|intimidad,arte,calma
M|Al Final de Este Viaje Silvio Rodríguez|1978|política,arte,intimidad
M|Mañana Será Bonito Karol G|2023|calma,arte,identidad
M|Fijación Oral, Vol. 1 Shakira|2005|arte,identidad,calma
M|Limón y Sal Julieta Venegas|2006|intimidad,arte,calma
M|Hasta la Raíz Natalia Lafourcade|2015|tradición,intimidad,arte
M|Entren Los Que Quieran Calle 13|2010|política,sátira,clase social
M|Residente Residente|2017|política,identidad,arte
M|Libertinaje Bersuit Vergarabat|1998|tensión,sátira,clase social
M|MAGDALENE FKA twigs|2019|intimidad,arte,identidad
M|LP1 FKA twigs|2014|intimidad,poco convencional,arte
M|Overgrown James Blake|2013|intimidad,calma,melancolía
M|Oil of Every Pearl's Un-Insides SOPHIE|2018|poco convencional,tecnología,arte
M|Art Angels Grimes|2015|arte,poco convencional,asombro
M|When We All Fall Asleep, Where Do We Go? Billie Eilish|2019|melancolía,alienación,arte
M|Sometimes I Might Be Introvert Little Simz|2021|identidad,arte,política
M|NO THANK YOU Little Simz|2022|arte,identidad,política
B|Cien años de soledad|1967|familia,tradición,asombro
B|El amor en los tiempos del cólera|1985|intimidad,melancolía,tradición
B|Crónica de una muerte anunciada|1981|crimen,conducta humana,tradición
B|El otoño del patriarca|1975|política,poco convencional,tradición
B|Rayuela|1963|poco convencional,intimidad,filosofía
B|Bestiario|1951|poco convencional,misterio,humor negro
B|La casa verde|1966|poco convencional,tradición,política
B|Conversación en La Catedral|1969|política,clase social,conducta humana
B|La ciudad y los perros|1963|tensión,clase social,identidad
B|Pedro Páramo|1955|misterio,tradición,familia
B|El llano en llamas|1953|clase social,tradición,tensión
B|La muerte de Artemio Cruz|1962|política,identidad,tradición
B|Aura|1962|misterio,fantasía,intimidad
B|Los detectives salvajes|1998|arte,poco convencional,identidad
B|2666|2004|crimen,misterio,arte
B|Amuleto|1999|política,poco convencional,melancolía
B|Nocturno de Chile|2000|política,humor negro,arte
B|Estrella distante|1996|política,arte,misterio
B|La literatura nazi en América|1996|sátira,poco convencional,medios
B|El gaucho insufrible|2003|humor negro,poco convencional,melancolía
B|El Aleph|1949|poco convencional,filosofía,asombro
B|El informe de Brodie|1970|poco convencional,crimen,filosofía
B|Historia universal de la infamia|1935|crimen,humor negro,poco convencional
B|Libro de arena|1975|poco convencional,misterio,filosofía
B|Sobre héroes y tumbas|1961|política,familia,misterio
B|El túnel|1948|crimen,obsesión,alienación
B|La invención de Morel|1940|poco convencional,misterio,fantasía
B|Santa Evita|1995|política,medios,misterio
B|Plata quemada|1997|crimen,tensión,clase social
B|Respiración artificial|1980|humor negro,poco convencional,intimidad
B|La traición de Rita Hayworth|1968|intimidad,familia,poco convencional
B|Boquitas pintadas|1969|tradición,intimidad,humor negro
B|El beso de la mujer araña|1976|política,intimidad,medios
B|La casa de los espíritus|1982|familia,política,tradición
B|Eva Luna|1987|tradición,intimidad,poco convencional
B|Paula|1994|familia,melancolía,intimidad
B|Como agua para chocolate|1989|familia,tradición,intimidad
B|La sombra del viento|2001|misterio,arte,tradición
B|El juego del ángel|2008|misterio,arte,poco convencional
B|La catedral del mar|2006|tradición,tensión,familia
B|Los pilares de la tierra|1989|tradición,tensión,arte
B|El nombre de la rosa|1980|misterio,tradición,filosofía
B|El péndulo de Foucault|1988|poco convencional,filosofía,sátira
B|La isla del día de antes|1994|poco convencional,misterio,filosofía
B|Baudolino|2000|humor negro,tradición,poco convencional
B|Si una noche de invierno un viajero|1979|poco convencional,arte,identidad
B|Las ciudades invisibles|1972|asombro,arte,filosofía
B|El barón rampante|1957|fantasía,identidad,humor negro
B|Confesiones de una máscara|1949|identidad,intimidad,arte
B|Kafka en la orilla|2002|poco convencional,misterio,fantasía
B|Crónica del pájaro que da cuerda al mundo|1994|poco convencional,misterio,tensión
B|1Q84|2009|poco convencional,misterio,intimidad
B|Sputnik, mi amor|1999|intimidad,melancolía,poco convencional
B|La chica del cumpleaños|2002|intimidad,melancolía,poco convencional
B|La casa de los siete tejados|1851|tradición,misterio,familia
B|Moby-Dick|1851|obsesión,asombro,tradición
B|Las bostonianas|1886|intimidad,política,identidad
B|Otra vuelta de tuerca|1898|misterio,tensión,fantasía
B|El corazón de las tinieblas|1899|alienación,tensión,política
B|Lord Jim|1900|identidad,alienación,obsesión
B|El agente secreto|1907|política,tensión,misterio
B|Nostromo|1904|política,clase social,tradición
B|La línea de sombra|1917|identidad,tensión,melancolía
B|El gran Gatsby|1925|clase social,melancolía,identidad
B|Suave es la noche|1934|melancolía,intimidad,clase social
B|Hermosos y malditos|1922|clase social,intimidad,melancolía
B|El ruido y la furia|1929|familia,tensión,poco convencional
B|Mientras agonizo|1930|familia,tensión,tradición
B|Luz de agosto|1932|tensión,clase social,crimen
B|De ratones y hombres|1937|clase social,familia,melancolía
B|Cannery Row|1945|calma,clase social,humor negro
B|Adiós a las armas|1929|intimidad,tensión,política
B|Por quién doblan las campanas|1940|política,tensión,intimidad
B|El viejo y el mar|1952|calma,obsesión,asombro
B|París era una fiesta|1964|melancolía,arte,intimidad
B|Sin novedad en el frente|1929|tensión,política,conducta humana
B|La montaña mágica|1924|filosofía,intimidad,tradición
B|Los Buddenbrook|1901|familia,clase social,tradición
B|La metamorfosis|1915|alienación,familia,poco convencional
B|El proceso|1925|alienación,política,poco convencional
B|Carta al padre|1919|familia,intimidad,tensión
B|El hombre sin atributos|1930|poco convencional,filosofía,identidad
B|La guerra de los mundos|1898|asombro,tecnología,tensión
B|La máquina del tiempo|1895|tecnología,asombro,poco convencional
B|El hombre invisible|1897|tecnología,alienación,tensión
B|Un mundo feliz|1932|tecnología,sátira,conducta humana
B|Rebelión en la granja|1945|política,sátira,clase social
B|Homenaje a Cataluña|1938|política,tensión,investigación
B|Sin blanca en París y Londres|1933|clase social,melancolía,humor negro
B|Fahrenheit 451|1953|medios,tecnología,política
B|Crónicas marcianas|1950|asombro,melancolía,poco convencional
B|El hombre ilustrado|1951|asombro,fantasía,poco convencional
B|Ciberíada|1965|poco convencional,sátira,tecnología
B|Neuromante|1984|tecnología,alienación,crimen
B|Count Zero|1986|tecnología,crimen,misterio
B|Snow Crash|1992|tecnología,sátira,poco convencional
B|La chica mecánica|2009|tecnología,tensión,clase social
B|El problema de los tres cuerpos|2008|tecnología,asombro,política
B|El bosque oscuro|2008|tecnología,tensión,filosofía
B|El fin de la muerte|2010|asombro,filosofía,tensión
B|La mano izquierda de la oscuridad|1969|identidad,poco convencional,filosofía
B|Los desposeídos|1974|política,filosofía,poco convencional
B|El nombre del mundo es Bosque|1972|política,tradición,filosofía
B|La rueda dentada|1971|tecnología,poco convencional,sátira
B|La narración de Arthur Gordon Pym|1838|asombro,tensión,misterio
B|Las aventuras de Huckleberry Finn|1884|tradición,familia,clase social
B|Un yanqui en la corte del rey Arturo|1889|sátira,política,poco convencional
B|Los viajes de Gulliver|1726|sátira,política,poco convencional
B|Cándido|1759|sátira,filosofía,humor negro
B|La cartuja de Parma|1839|política,intimidad,tradición
B|Rojo y negro|1830|clase social,obsesión,identidad
B|Los miserables|1862|clase social,política,familia
B|Nuestra Señora de París|1831|tradición,tensión,familia
B|El conde de Montecristo|1844|crimen,obsesión,investigación
B|Los tres mosqueteros|1844|tensión,familia,humor negro
B|Crimen y castigo|1866|crimen,obsesión,filosofía
B|Los hermanos Karamázov|1880|familia,filosofía,crimen
B|El idiota|1869|identidad,filosofía,intimidad
B|Los demonios|1872|política,poco convencional,filosofía
B|Memorias del subsuelo|1864|alienación,filosofía,humor negro
B|Guerra y paz|1869|política,familia,tradición
B|Anna Karénina|1878|intimidad,familia,tradición
B|La muerte de Iván Ilich|1886|filosofía,melancolía,intimidad
B|Almas muertas|1842|sátira,poco convencional,clase social
B|Corazón de perro|1925|sátira,tecnología,política
B|El Don apacible|1940|tradición,política,familia
B|La ciudad y la ciudad|2009|crimen,misterio,poco convencional
B|La casa de hojas|2000|poco convencional,tensión,arte
B|Bendición|2013|tecnología,poco convencional,misterio
B|Cadáver exquisito|2017|tensión,poco convencional,clase social
B|Distancia de rescate|2014|tensión,misterio,familia
B|Las cosas que perdimos en el fuego|2016|tensión,poco convencional,clase social
B|Los peligros de fumar en la cama|2009|tensión,poco convencional,intimidad
B|Nuestra parte de noche|2019|misterio,familia,tensión
B|Kentukis|2018|tecnología,conducta humana,poco convencional
B|El núcleo del disturbio|2002|humor negro,poco convencional,clase social
B|Los siete locos|1929|política,poco convencional,alienación
B|Los lanzallamas|1931|política,alienación,tensión
B|Adán Buenosayres|1948|poco convencional,arte,tradición
B|El juguete rabioso|1926|clase social,alienación,identidad
B|Zama|1956|melancolía,tradición,política
B|El astillero|1961|alienación,trabajo,melancolía
B|Un mundo para Julius|1970|clase social,familia,tradición
B|La ciudad de las bestias|2002|asombro,política,identidad
B|La suma de los días|2007|familia,melancolía,intimidad
B|El cuaderno de Maya|2011|crimen,identidad,tensión
B|Inés del alma mía|2006|tradición,política,intimidad
B|El Zorro|2005|tradición,arte,identidad
B|Retrato en sepia|2000|familia,tradición,misterio
B|Hija de la fortuna|1999|tradición,clase social,asombro
B|Mi país inventado|2003|melancolía,tradición,política
B|El bosque de los pigmeos|2004|asombro,tensión,identidad
B|La isla bajo el mar|2009|clase social,tradición,tensión
B|El amante japonés|2015|intimidad,melancolía,política
B|Más allá del invierno|2017|intimidad,política,familia
B|Largo pétalo de mar|2019|política,familia,tradición
B|Violeta|2022|familia,política,intimidad
B|El viento conoce mi nombre|2023|familia,tensión,política
B|Hamnet|2020|familia,melancolía,arte
B|El año de la muerte de Ricardo Reis|1984|identidad,melancolía,filosofía
B|Ensayo sobre la ceguera|1995|clase social,conducta humana,tensión
B|Ensayo sobre la lucidez|2004|política,sátira,conducta humana
B|La balsa de piedra|1986|política,asombro,filosofía
B|Las intermitencias de la muerte|2005|poco convencional,filosofía,sátira
B|El hombre duplicado|2002|identidad,poco convencional,filosofía
B|Memorial del convento|1982|tradición,arte,familia
B|Historia del cerco de Lisboa|1989|arte,identidad,política
B|La dama del perrito|1899|intimidad,melancolía,tradición
B|La gaviota|1896|arte,familia,tensión
B|Las tres hermanas|1901|familia,melancolía,trabajo
B|El jardín de los cerezos|1904|tradición,clase social,melancolía
B|La señora Dalloway|1925|intimidad,identidad,melancolía
B|Al faro|1927|familia,arte,melancolía
B|Orlando|1928|identidad,poco convencional,arte
B|Las olas|1931|arte,poco convencional,identidad
B|Una habitación propia|1929|arte,política,identidad
B|Cumbres borrascosas|1847|intimidad,tensión,tradición
B|Jane Eyre|1847|identidad,tradición,intimidad
B|El extraño caso del doctor Jekyll y el señor Hyde|1886|identidad,poco convencional,tensión
B|Frankenstein|1818|tecnología,identidad,tensión
B|Drácula|1897|tensión,tradición,fantasía
B|El retrato de Dorian Gray|1890|identidad,arte,poco convencional
B|El fantasma de Canterville|1887|humor negro,fantasía,sátira
B|La importancia de llamarse Ernesto|1895|sátira,identidad,humor negro
B|Casa desolada|1853|clase social,misterio,tradición
B|Tiempos difíciles|1854|clase social,trabajo,sátira
B|Grandes esperanzas|1861|clase social,identidad,tradición
B|Historia de dos ciudades|1859|política,tensión,tradición
B|Nuestro común amigo|1865|clase social,intimidad,misterio
B|El señor de los anillos|1954|fantasía,tradición,asombro
B|El hobbit|1937|fantasía,asombro,familia
B|El Silmarillion|1977|tradición,fantasía,arte
B|La historia de Kullervo|2015|tensión,tradición,fantasía
B|Juego de tronos|1996|política,familia,tensión
B|Choque de reyes|1998|política,tensión,familia
B|Tormenta de espadas|2000|política,tensión,crimen
B|Festín de cuervos|2005|política,crimen,tensión
B|Danza de dragones|2011|política,tensión,tradición
B|El nombre del viento|2007|arte,misterio,fantasía
B|El temor de un hombre sabio|2011|arte,misterio,poco convencional
B|Palabras de luz|2014|fantasía,tensión,misterio
B|Juramentada|2017|tensión,tradición,asombro
B|El ritmo de la guerra|2020|tensión,familia,asombro
B|Fundación e Imperio|1952|política,tensión,tecnología
B|Segunda Fundación|1953|política,misterio,tecnología
B|Yo, robot|1950|tecnología,conducta humana,filosofía
B|El fin de la eternidad|1955|tecnología,poco convencional,filosofía
B|Los propios dioses|1972|tecnología,asombro,filosofía
B|La última pregunta|1956|asombro,filosofía,tensión
B|Soy leyenda|1954|alienación,tensión,poco convencional
B|El hombre menguante|1956|alienación,tensión,poco convencional
B|La casa infernal|1971|tensión,fantasía,misterio
B|El resplandor|1977|tensión,familia,misterio
B|It|1986|tensión,familia,tradición
B|Carrie|1974|tensión,identidad,conducta humana
B|La larga marcha|1979|tensión,política,conducta humana
B|El misterio de Salem's Lot|1975|tensión,tradición,misterio
B|La zona muerta|1979|política,tensión,poco convencional
B|22/11/63|2011|política,intimidad,tensión
B|Doctor Sueño|2013|tensión,misterio,familia
B|Holly|2023|crimen,tensión,conducta humana
B|El instituto|2019|tensión,tecnología,familia
B|Quien pierde paga|2015|crimen,tensión,obsesión
B|La sombra de la sirena|2011|crimen,investigación,misterio
B|Los cien años de Lenni y Margot|2020|intimidad,melancolía,calma
B|El abuelo que saltó por la ventana y se largó|2009|humor negro,poco convencional,calma
B|La analfabeta que era un genio de los números|2013|humor negro,política,clase social
B|El hombre que perseguía su sombra|2016|crimen,tensión,investigación
B|Eleanor Oliphant está perfectamente|2017|intimidad,melancolía,incomodidad
B|La campana de cristal|1963|melancolía,identidad,alienación
B|La mujer eunuco|1970|intimidad,política,identidad
B|Sobre la fotografía|1977|medios,arte,filosofía
B|Cómo mueren las democracias|2018|política,investigación,conducta humana
B|Pensar rápido, pensar despacio|2011|conducta humana,filosofía,trabajo
B|Antifrágil|2012|conducta humana,filosofía,trabajo
B|Sapiens|2011|tradición,investigación,conducta humana
B|21 lecciones para el siglo XXI|2018|tecnología,política,filosofía
B|El infinito en un junco|2019|arte,tradición,investigación
B|Fariña|2015|crimen,política,investigación
B|La vida secreta de las plantas|1973|asombro,investigación,filosofía
B|La utilidad de lo inútil|2013|arte,filosofía,calma
B|Elogio de la lentitud|2004|calma,filosofía,trabajo
B|El arte de la guerra|1905|política,tensión,filosofía
B|El libro de los cinco anillos|1645|tradición,filosofía,trabajo
B|Hagakure|1716|tradición,filosofía,tensión
B|El príncipe|1532|política,tensión,filosofía
B|Utopía|1516|política,poco convencional,filosofía
B|Elogio de la locura|1511|sátira,filosofía,tradición
B|El contrato social|1762|política,filosofía,tradición
B|El espíritu de las leyes|1748|política,filosofía,tradición
B|La riqueza de las naciones|1776|trabajo,política,filosofía
B|Crítica de la razón pura|1781|filosofía,investigación,arte
B|Fundamentación de la metafísica de las costumbres|1785|filosofía,conducta humana,tradición
B|Así habló Zaratustra|1883|filosofía,poco convencional,arte
B|La genealogía de la moral|1887|filosofía,conducta humana,tradición
B|Ser y tiempo|1927|filosofía,poco convencional,identidad
B|El ser y la nada|1943|filosofía,alienación,identidad
B|La náusea|1938|alienación,filosofía,poco convencional
B|Los caminos de la libertad|1945|política,filosofía,intimidad
B|El mito de Sísifo|1942|filosofía,melancolía,tensión
B|El hombre rebelde|1951|política,filosofía,tensión
B|La caída|1956|identidad,filosofía,humor negro
B|Vigilar y castigar|1975|política,filosofía,conducta humana
B|Historia de la sexualidad|1976|identidad,política,filosofía
B|Las palabras y las cosas|1966|poco convencional,filosofía,tradición
B|El orden del discurso|1970|medios,política,filosofía
B|La sociedad del espectáculo|1967|medios,política,sátira
B|El sistema de los objetos|1968|clase social,medios,filosofía
B|Amor líquido|2003|intimidad,filosofía,clase social
B|Vida de consumo|2007|clase social,medios,filosofía
B|El capital en el siglo XXI|2013|clase social,política,investigación
B|Por qué fracasan los países|2012|política,clase social,investigación
B|Armas, gérmenes y acero|1997|investigación,tradición,política
B|El gen egoísta|1976|investigación,conducta humana,filosofía
B|El relojero ciego|1986|investigación,filosofía,asombro
B|Breves respuestas a las grandes preguntas|2018|investigación,filosofía,asombro
B|El universo en una cáscara de nuez|2001|asombro,investigación,filosofía
B|Siete breves lecciones de física|2014|asombro,investigación,calma
B|Un punto azul pálido|1994|asombro,investigación,filosofía
B|El mundo y sus demonios|1995|investigación,filosofía,política
B|El hombre que confundió a su mujer con un sombrero|1985|conducta humana,misterio,arte
B|Musicofilia|2007|arte,conducta humana,asombro
B|Alucinaciones|2012|conducta humana,misterio,arte
B|Pensar con las manos|2009|trabajo,arte,filosofía
B|El instante eterno|2001|filosofía,arte,intimidad
B|Mientras escribo|2000|trabajo,arte,identidad
B|Los cuadernos de Malte Laurids Brigge|1910|alienación,arte,intimidad
B|Elegías de Duino|1923|arte,melancolía,filosofía
B|La educación sentimental|1869|intimidad,clase social,melancolía
B|Madame Bovary|1856|intimidad,clase social,sátira
B|Salambó|1862|tradición,tensión,arte
B|Bel Ami|1885|clase social,sátira,identidad
B|Germinal|1885|clase social,trabajo,política
B|Naná|1880|clase social,medios,sátira
B|La taberna|1877|clase social,melancolía,tensión
B|La bestia humana|1890|crimen,tensión,clase social
B|El vientre de París|1873|clase social,tradición,humor negro
B|En busca del tiempo perdido|1913|melancolía,arte,intimidad
B|Poeta en Nueva York|1940|arte,alienación,tensión
B|La casa de Bernarda Alba|1945|familia,tensión,tradición
B|Mariana Pineda|1927|política,tradición,arte
B|Veinte poemas de amor y una canción desesperada|1924|intimidad,arte,melancolía
B|España en el corazón|1937|política,tensión,arte
B|La Araucana|1569|tradición,política,arte
B|Os Lusíadas|1572|tradición,asombro,política
B|Kokoro|1914|alienación,identidad,melancolía
D|Grizzly Man|2005|conducta humana,obsesión,asombro
D|Hoop Dreams|1994|clase social,trabajo,asombro
D|The Fog of War|2003|política,investigación,conducta humana
D|Citizenfour|2014|política,tecnología,medios
D|Bowling for Columbine|2002|política,sátira,conducta humana
D|Fahrenheit 9/11|2004|política,sátira,medios
D|Sicko|2007|política,sátira,clase social
D|The Social Dilemma|2020|tecnología,medios,conducta humana
D|Jiro Dreams of Sushi|2011|trabajo,arte,obsesión
D|Searching for Sugar Man|2012|arte,misterio,melancolía
D|Exit Through the Gift Shop|2010|arte,medios,sátira
D|Capturing the Friedmans|2003|familia,crimen,conducta humana
D|Making a Murderer|2015|crimen,investigación,política
D|Wild Wild Country|2018|política,conducta humana,medios
D|Tiger King|2020|conducta humana,medios,poco convencional
D|Don't F**k with Cats|2019|crimen,investigación,medios
D|Three Identical Strangers|2018|identidad,misterio,conducta humana
D|Touching the Void|2003|tensión,obsesión,asombro
D|The Dawn Wall|2017|obsesión,trabajo,asombro
D|Cartel Land|2015|crimen,política,tensión
D|City of Ghosts|2017|política,medios,tensión
D|Last Men in Aleppo|2017|tensión,política,conducta humana
D|For Sama|2019|familia,política,tensión
D|Crip Camp|2020|política,identidad,familia
D|I Am Not Your Negro|2016|política,medios,identidad
D|O.J.: Made in America|2016|crimen,medios,clase social
D|Sans Soleil|1983|medios,arte,poco convencional
D|Koyaanisqatsi|1982|asombro,tecnología,arte
D|Grey Gardens|1975|familia,conducta humana,melancolía
D|Paris Is Burning|1990|identidad,clase social,arte
D|The Look of Silence|2014|política,conducta humana,investigación
D|Cameraperson|2016|medios,arte,conducta humana
D|Fire of Love|2022|asombro,obsesión,intimidad
D|20 Days in Mariupol|2023|tensión,política,medios
D|American Factory|2019|trabajo,clase social,política
D|Honeyland|2019|tradición,trabajo,calma
D|Stories We Tell|2012|familia,misterio,medios
D|When We Were Kings|1996|arte,identidad,medios
D|The King of Kong|2007|obsesión,humor negro,conducta humana
D|Anvil! The Story of Anvil|2008|arte,humor negro,melancolía
D|Dig!|2004|arte,obsesión,medios
D|Metallica: Some Kind of Monster|2004|arte,tensión,conducta humana
D|Buena Vista Social Club|1999|tradición,arte,melancolía
D|Ryuichi Sakamoto: Coda|2017|arte,calma,melancolía
D|Kurt Cobain: Montage of Heck|2015|arte,melancolía,medios
D|What Happened, Miss Simone?|2015|arte,política,identidad
D|The Beatles: Get Back|2021|arte,trabajo,calma
D|Summer of Soul|2021|arte,política,asombro
D|20 Feet from Stardom|2013|arte,trabajo,identidad
D|Stop Making Sense|1984|arte,tensión,asombro
D|The Last Waltz|1978|arte,tradición,melancolía
D|Woodstock|1970|arte,asombro,tradición
D|Dont Look Back|1967|medios,arte,identidad
D|Monterey Pop|1968|arte,asombro,tradición
D|Man with a Movie Camera|1929|arte,poco convencional,asombro
D|Nanook of the North|1922|tradición,asombro,medios
D|Los Angeles Plays Itself|2003|medios,arte,investigación
D|The Emperor's Naked Army Marches On|1987|política,conducta humana,poco convencional
D|The War Game|1966|política,tensión,medios
D|F for Fake|1973|medios,arte,poco convencional
D|Gates of Heaven|1978|conducta humana,calma,poco convencional
P|This American Life|1995|investigación,conducta humana,medios
P|Planet Money|2008|trabajo,clase social,investigación
P|The Memory Palace|2008|tradición,melancolía,investigación
P|My Favorite Murder|2016|crimen,humor negro,conducta humana
P|Stuff You Should Know|2008|investigación,conducta humana,calma
P|Invisibilia|2015|conducta humana,investigación,poco convencional
P|The History of Rome|2007|tradición,política,investigación
P|Hardcore History|2006|tensión,tradición,investigación
P|The Rest Is Politics|2022|política,medios,sátira
P|Pod Save America|2017|política,sátira,medios
P|WTF with Marc Maron|2009|humor negro,intimidad,medios
P|Conan O'Brien Needs a Friend|2018|humor negro,intimidad,incomodidad
P|SmartLess|2020|humor negro,medios,incomodidad
P|Scriptnotes|2011|arte,trabajo,investigación
P|Song Exploder|2014|arte,trabajo,intimidad
P|Switched on Pop|2014|arte,medios,investigación
P|Cocaine & Rhinestones|2017|arte,tradición,crimen
P|The Teacher's Pet|2018|crimen,investigación,medios`;
const C = CATALOG.split('\n').filter(Boolean).map((l, id) => {
  const p = l.split('|');
  return {id, k:p[0], t:p[1], y:+p[2], g:p[3].split(',')};
});

let S = {r:{}, saved:[], adj:{}, sig:{}, img:{}, extra:[], keys:{}, duel:0, k:'', page:0};
try { Object.assign(S, JSON.parse(localStorage.menda2 || '{}')); } catch (e) {}
if (!KINDS.includes(S.k)) S.k = '';
if (!S.keys || typeof S.keys !== 'object') S.keys = {};
if (!Array.isArray(S.extra)) S.extra = [];
if (!S.r || typeof S.r !== 'object') S.r = {};
if (!Array.isArray(S.saved)) S.saved = [];
if (!S.img || typeof S.img !== 'object') S.img = {};
/* v2: las portadas se emparejan por titulo exacto; se tiran las guardadas antes. */
if (!S.v || S.v < 3) { S.img = {}; S.v = 3; try { save(); } catch (e) {} }

const save = () => { try { localStorage.menda2 = JSON.stringify(S); } catch (e) {} };
const esc = s => String(s == null ? '' : s).replace(/[&<>"'`]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[c]));
const all = () => C.concat(S.extra);
const get = id => all().find(x => x.id == id);
const ofKind = k => all().filter(x => !k || x.k === k);
const kindName = k => KIND[k] || 'Otro';

/* ---------- perfil de gusto, por tipo ---------- */
function profile(kind) {
  const p = {};
  const add = (g, w) => { if (typeof g === 'string' && g) p[g] = (p[g] || 0) + w; };
  for (const g in S.adj) add(g, +S.adj[g] || 0);
  const sig = (name, kinds) => {
    if (kind && !kinds.includes(kind)) return;
    const s = S.sig[name];
    if (!s || typeof s !== 'object') return;
    for (const g in s) add(g, +s[g] || 0);
  };
  sig('Spotify', ['M']);
  sig('YouTube', ['F','S','D']);
  for (const id in S.r) {
    const x = get(id);
    if (!x || (kind && x.k !== kind)) continue;
    const w = (W[S.r[id]] || 0) * (x.id >= 1000 ? 0.3 : 1);
    x.g.forEach(g => add(g, w));
  }
  return p;
}
const score = (x, p) => x.g.reduce((s, g) => s + (p[g] || 0), 0) / Math.sqrt(x.g.length || 1);
const ranked = (kind, p) => ofKind(kind).filter(x => !(x.id in S.r)).sort((a, b) => score(b, p) - score(a, p));
const why = (x, p) => {
  const t = x.g.filter(g => p[g] > 0).sort((a, b) => p[b] - p[a]).slice(0, 2);
  return t.length ? 'Porque tiras hacia ' + esc(t.join(' y ')) + '.' : 'Un punto de partida: aún no sé si va contigo.';
};

/* ---------- portadas (con caché y sin inundar las APIs) ---------- */
const J = async (u, o) => {
  const r = await fetch(u, o);
  if (!r.ok) throw Error(r.status);
  return r.json();
};
const E = encodeURIComponent;
const noCover = new Set();
const queue = [];
let inflight = 0;

const normT = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const simT = (a, b) => {
  const A = new Set(normT(a).split(' ').filter(Boolean)), B = new Set(normT(b).split(' ').filter(Boolean));
  if (!A.size || !B.size) return 0;
  let n = 0; A.forEach(w => { if (B.has(w)) n++; });
  return n / B.size;
};
const sameTitle = (a, b) => {
  const A = normT(a), B = normT(b);
  return !!A && (A === B || A.startsWith(B) || B.startsWith(A));
};

/* Portada solo si el título (y el año, cuando la fuente lo da) coincide.
   Si no hay certeza, se devuelve null y la tarjeta se queda con su título. */
async function cover(x) {
  const t = x.t;
  if (x.k === 'B') {
    const d = await J('https://openlibrary.org/search.json?title=' + E(t) + '&limit=8&fields=title,cover_i,first_publish_year');
    const hit = (d.docs || []).find(o => {
      if (!o.cover_i) return false;
      if (!sameTitle(o.title, t)) return false;
      return !o.first_publish_year || Math.abs(o.first_publish_year - x.y) <= 1;
    });
    return hit ? 'https://covers.openlibrary.org/b/id/' + E(String(hit.cover_i)) + '-L.jpg' : null;
  }
  if (x.k === 'S') {
    const d = await J('https://api.tvmaze.com/singlesearch/shows?q=' + E(t));
    if (!d || !d.image || !d.image.original) return null;
    return sameTitle(d.name, t) ? d.image.original : null;
  }
  if (x.k === 'M' || x.k === 'P') {
    const d = await J('https://itunes.apple.com/search?term=' + E(t) + '&limit=5&entity=' + (x.k === 'M' ? 'album' : 'podcast'));
    const hit = (d.results || []).find(o => {
      if (!o.artworkUrl100) return false;
      const nm = o.collectionName || o.trackName || '';
      if (!sameTitle(nm, t) && simT(nm, t) < 0.6) return false;
      if (x.k === 'M' && o.artistName && normT(t).indexOf(normT(o.artistName)) < 0) return false;
      return true;
    });
    return hit ? String(hit.artworkUrl100).replace('100x100', '600x600') : null;
  }
  const d = await J('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=3&gsrsearch=' + E(t + ' ' + x.y + ' film') + '&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any');
  const pages = Object.values((d.query && d.query.pages) || {});
  const hit = pages.find(p => {
    if (!p.thumbnail || !p.thumbnail.source) return false;
    const m = String(p.title || '').match(/^(.*?)\s*\(([^)]*)\)\s*$/);
    const base = m ? m[1] : p.title;
    const paren = m ? m[2] : '';
    if (normT(base) !== normT(t)) return false;
    if (paren && !/\b(1[89]\d\d|20\d\d)\b|film|pel[ií]cula/i.test(paren)) return false;
    const file = decodeURIComponent(String(p.thumbnail.source).split('/').pop()).toLowerCase().replace(/[^a-z0-9]+/g, ' ');
    const words = normT(t).split(' ').filter(w => w.length > 3);
    return words.some(w => file.indexOf(w) >= 0);
  });
  return hit ? hit.thumbnail.source : null;
}

const imgTag = (u, x) => '<img src="' + esc(u) + '" alt="' + esc(x.t) + '" loading="lazy" decoding="async">';

function paint(id, url) {
  const x = get(id);
  if (!x) return;
  document.querySelectorAll('[data-c="' + Number(id) + '"]').forEach(el => {
    el.style.background = 'none';
    el.innerHTML = imgTag(url, x);
  });
}
const tries = {};
function pump() {
  while (inflight < 2 && queue.length) {
    const id = queue.shift();
    if (S.img[id] || noCover.has(id)) continue;
    inflight++;
    const x = get(id);
    Promise.resolve(x ? cover(x) : null).then(u => {
      if (u) { S.img[id] = u; save(); paint(id, u); }
      else { noCover.add(id); }
    }).catch(() => {
      tries[id] = (tries[id] || 0) + 1;
      if (tries[id] < 3) queue.push(id);
      else noCover.add(id);
    }).then(() => {
      inflight--;
      setTimeout(pump, 250);
    });
  }
}
function observeCovers() {
  const els = document.querySelectorAll('.art[data-c]');
  if (!('IntersectionObserver' in window)) { els.forEach(el => { queue.push(el.dataset.c); }); pump(); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      queue.push(e.target.dataset.c);
    });
    pump();
  }, {rootMargin: '400px'});
  els.forEach(el => io.observe(el));
}

/* ---------- piezas de interfaz ---------- */
const art = x => '<div class="art' + (x.k === 'M' || x.k === 'P' ? ' sq' : '') + '" data-c="' + Number(x.id) + '" style="background:linear-gradient(165deg,' + COL[x.id % 5] + ',#111118)">' + (S.img[x.id] ? imgTag(S.img[x.id], x) : esc(x.t)) + '</div>';
const ACTIONS = [['love','Me encanta'],['like','Me gusta'],['no','No me interesa'],['seen','Ya lo conozco'],['hide','Menos así'],['save','']];
const card = (x, p) => '<article>' + art(x) + '<div class="info"><span class="tag">' + esc(kindName(x.k)) + '</span><b>' + esc(x.t) + '</b><br><small>' + x.y + '</small><p>' + why(x, p) + '</p><div class="acts">' +
  ACTIONS.map(([a, n]) => '<button data-a="' + a + '" data-id="' + Number(x.id) + '" aria-pressed="' + (a === 'save' ? S.saved.includes(x.id) : S.r[x.id] === a) + '">' + (a === 'save' ? (S.saved.includes(x.id) ? 'Quitar' : 'Guardar') : n) + '</button>').join('') +
  '</div></div></article>';
const grid = (l, p) => l.length ? '<div class="grid">' + l.map(x => card(x, p)).join('') + '</div>' : '<p>Aquí no hay nada todavía.</p>';
const chips = () => '<div class="chips"><button data-k="" aria-pressed="' + (S.k === '') + '">Todo</button>' +
  KINDS.map(k => '<button data-k="' + k + '" aria-pressed="' + (S.k === k) + '">' + KIND[k] + '</button>').join('') + '</div>';
const field = (k, n) => '<label class="field">' + esc(n) + '<br><input type="password" autocomplete="off" spellcheck="false" data-key="' + k + '" value="' + esc(S.keys[k] || '') + '"></label>';

/* ---------- duelo: siempre dentro del mismo tipo ---------- */
function duelPair() {
  const kinds = S.k ? [S.k] : KINDS;
  const kind = kinds[S.duel % kinds.length];
  const pool = all().filter(x => x.k === kind && !(x.id in S.r));
  if (pool.length < 2) return null;
  const n = pool.length;
  const a = pool[(S.duel * 7) % n];
  let b = pool[(S.duel * 13 + 3) % n];
  if (b.id === a.id) b = pool[(pool.indexOf(a) + 1) % n];
  return b.id === a.id ? null : [a, b];
}

/* ---------- vistas ---------- */
function render() {
  const p = profile(S.k);
  const nav = document.getElementById('nav');
  nav.innerHTML = ['Inicio','Explorar','Mi gusto','Guardados','Conexiones'].map(v =>
    '<button data-v="' + v + '" aria-pressed="' + (v === view) + '">' + v + '</button>').join('');
  let h = '';

  if (view === 'Inicio') {
    const d = duelPair();
    let body = '';
    if (S.k) body = '<h2>Para ti</h2>' + grid(ranked(S.k, p).slice(0, 12), p);
    else body = KINDS.map(k => {
      const l = ranked(k, p).slice(0, 4);
      return l.length ? '<h2>' + KIND[k] + '</h2><div class="grid">' + l.map(x => card(x, p)).join('') + '</div>' : '';
    }).join('');
    const surprisePool = ofKind(S.k);
    const sx = surprisePool[spin % (surprisePool.length || 1)];
    h = '<h1>Descubre lo próximo que te va a encantar.</h1>' + chips() +
      (d ? '<h2>¿Cuál te llama más?</h2><div class="duel">' + d.map(x => '<button data-duel="' + Number(x.id) + '">' + art(x) + '<span class="cap">' + esc(x.t) + '</span></button>').join('') + '</div><p><button data-duel="no">Ninguno</button></p>' : '') +
      body +
      '<h2>Sorpréndeme</h2><p><button data-spin>Otra</button></p>' + grid(sx ? [sx] : [], p);
  }

  if (view === 'Explorar') {
    const w = q.toLowerCase();
    const list = ranked(S.k, p).filter(x => (x.t + ' ' + kindName(x.k) + ' ' + x.g.join(' ')).toLowerCase().includes(w));
    const show = list.slice(0, (S.page + 1) * PAGE);
    h = '<h2>Explorar</h2>' + chips() +
      '<input id="q" placeholder="Título, tipo o tema" value="' + esc(q) + '"><p>Pulsa Intro para buscar. ' + list.length + ' resultados.</p>' +
      grid(show, p) + (show.length < list.length ? '<p><button data-more>Ver más</button></p>' : '');
  }

  if (view === 'Mi gusto') {
    const t = Object.entries(p).filter(a => a[1]).sort((a, b) => b[1] - a[1]);
    h = '<h2>Tu gusto, hasta ahora</h2>' + chips() +
      '<p>' + (S.k ? 'Solo lo que has valorado en ' + esc(kindName(S.k).toLowerCase()) + '.' : 'Sumando todos los tipos.') + '</p>' +
      (t.length ? t.map(([g, v]) => '<p><button data-adj="' + esc(g) + '" data-d="-1" aria-label="Menos">−</button> <button data-adj="' + esc(g) + '" data-d="1" aria-label="Más">+</button> ' + esc(g) + ' (' + v.toFixed(1) + ')</p>').join('') : '<p>Valora algo para empezar.</p>');
  }

  if (view === 'Guardados') {
    h = '<h2>Guardados</h2>' + chips() + grid(S.saved.map(get).filter(x => x && (!S.k || x.k === S.k)), p);
  }

  if (view === 'Conexiones') {
    h = '<h2>Conexiones</h2><p role="status">' + esc(note) + '</p>' +
      '<p>Dirección de retorno para Spotify: ' + esc(location.origin + location.pathname) + '</p>' +
      '<h2>Letterboxd</h2><p>Sube el archivo ratings.csv de tu exportación (máximo 2 MB). Con la clave de TMDB se añaden tus películas; sin ella, solo cuentan las del catálogo. <a href="https://letterboxd.com/settings/data/" target="_blank" rel="noopener noreferrer">Descargar tu exportación</a></p>' +
      field('tmdb', 'Clave API de TMDB') + '<p class="hint">Las claves se quedan en este navegador. <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer">Sacar una clave de TMDB</a></p>' +
      '<input type="file" id="csv" accept=".csv,text/csv">' +
      '<h2>Spotify</h2>' + field('sp', 'Client ID') + '<button data-sp>Conectar Spotify</button>' +
      '<h2>YouTube</h2>' + field('yt', 'Client ID de Google (OAuth web)') + '<button data-yt>Conectar YouTube</button>' +
      '<h2>Tus datos</h2><button data-off>Borrar lo importado</button>';
  }

  document.getElementById('view').innerHTML = h;
  observeCovers();
}

/* ---------- importadores ---------- */
const MAP = [[/indie|alternative|sad|emo|shoegaze/,'melancolía'],[/hip hop|rap|punk|polít|politi|news|noticias/,'política'],[/jazz|classical|ambient|lofi|relax/,'calma'],[/flamenco|folk|tradici/,'tradición'],[/psych|space|science|ciencia/,'asombro'],[/experimental|art /,'poco convencional'],[/electro|techno|tech|tecnolog/,'tecnología'],[/comedy|comedia|humor/,'humor negro'],[/crime|crimen|misterio/,'crimen'],[/document|investig|history|historia/,'investigación'],[/philosoph|filosof/,'filosofía']];

function signal(name, texts) {
  const s = {};
  texts.slice(0, 500).forEach(t => {
    const low = String(t == null ? '' : t).toLowerCase();
    MAP.forEach(([r, g]) => { if (r.test(low)) s[g] = (s[g] || 0) + 1; });
  });
  const m = Math.max(1, ...Object.values(s));
  for (const g in s) s[g] = +(3 * s[g] / m).toFixed(1);
  S.sig[name] = s;
  note = name + ': ' + Math.min(texts.length, 500) + ' elementos leídos, ' + Object.keys(s).length + ' temas detectados.';
  view = 'Conexiones'; save(); render();
}

const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
async function spotify() {
  if (!S.keys.sp) return fail('Falta el Client ID de Spotify.');
  const v = b64(crypto.getRandomValues(new Uint8Array(48)));
  sessionStorage.v = v;
  location = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({
    client_id: S.keys.sp, response_type: 'code', redirect_uri: location.origin + location.pathname,
    scope: 'user-top-read', code_challenge_method: 'S256',
    code_challenge: b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)))
  });
}
async function spotifyBack() {
  const code = new URLSearchParams(location.search).get('code');
  if (!code || !sessionStorage.v) return;
  history.replaceState(null, '', location.pathname);
  try {
    const t = await J('https://accounts.spotify.com/api/token', {method: 'POST', body: new URLSearchParams({
      client_id: S.keys.sp, grant_type: 'authorization_code', code,
      redirect_uri: location.origin + location.pathname, code_verifier: sessionStorage.v
    })});
    const d = await J('https://api.spotify.com/v1/me/top/artists?limit=50', {headers: {Authorization: 'Bearer ' + t.access_token}});
    signal('Spotify', (d.items || []).map(a => (a.genres || []).join(' ') + ' '));
  } catch (e) { fail('Spotify ha rechazado la conexión (' + e.message + '). Revisa que tu usuario esté autorizado en la app.'); }
}
function youtube() {
  if (!S.keys.yt || !window.google) return fail('Falta el Client ID de Google o no ha cargado su script.');
  google.accounts.oauth2.initTokenClient({
    client_id: S.keys.yt, scope: 'https://www.googleapis.com/auth/youtube.readonly',
    callback: async t => {
      try {
        const d = await J('https://www.googleapis.com/youtube/v3/subscriptions?part=snippet&mine=true&maxResults=50', {headers: {Authorization: 'Bearer ' + t.access_token}});
        signal('YouTube', (d.items || []).map(i => i.snippet.title + ' ' + (i.snippet.description || '')));
      } catch (e) { fail('YouTube ha dado error ' + e.message); }
    }
  }).requestAccessToken();
}
function fail(m) { note = String(m); view = 'Conexiones'; render(); }

/* ---------- CSV de Letterboxd: validado antes de tocar nada ---------- */
const GEN = {28:'tensión',53:'tensión',35:'humor negro',80:'crimen',99:'investigación',18:'intimidad',10751:'familia',14:'fantasía',12:'asombro',878:'tecnología',9648:'misterio',36:'tradición',10749:'intimidad',10752:'política',27:'tensión'};
const MAX_BYTES = 2 * 1024 * 1024, MAX_ROWS = 5000, MAX_TMDB = 120;

function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
    if (rows.length > MAX_ROWS + 1) throw Error('Demasiadas filas');
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const clean = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 200);

async function letterboxd(file) {
  if (!file) return;
  if (file.size > MAX_BYTES) return fail('Ese archivo es demasiado grande para un ratings.csv.');
  let rows;
  try { rows = parseCSV(await file.text()); }
  catch (e) { return fail('No he podido leer el archivo: ' + e.message + '.'); }
  if (!rows.length) return fail('El archivo está vacío.');
  const hd = rows.shift().map(h => h.trim());
  const [n, y, r] = ['Name','Year','Rating'].map(k => hd.indexOf(k));
  if (n < 0 || y < 0 || r < 0) return fail('Ese archivo no es ratings.csv (faltan Name, Year o Rating).');
  const list = rows.filter(c => c.length > r).slice(-300);
  const thisYear = new Date().getFullYear();
  let done = 0, lookups = 0;
  for (const [i, c] of list.entries()) {
    const name = clean(c[n]), year = parseInt(clean(c[y]), 10), rating = parseFloat(clean(c[r]));
    if (!name || !(year >= 1880 && year <= thisYear + 2) || !isFinite(rating)) continue;
    let x = all().find(m => m.t.toLowerCase() === name.toLowerCase() && m.y === year);
    if (!x && S.keys.tmdb && lookups < MAX_TMDB) {
      lookups++;
      try {
        const m = (await J('https://api.themoviedb.org/3/search/movie?api_key=' + E(S.keys.tmdb) + '&query=' + E(name) + '&year=' + year)).results[0];
        if (m && Array.isArray(m.genre_ids)) {
          const tags = [...new Set(m.genre_ids.map(g => GEN[g]).filter(Boolean))];
          if (tags.length) {
            x = {id: 1000 + S.extra.length, k: 'F', t: name, y: year, g: tags};
            S.extra.push(x);
            if (m.poster_path) S.img[x.id] = 'https://image.tmdb.org/t/p/w500' + m.poster_path;
          }
        }
      } catch (e) { return fail('TMDB no responde o la clave no es válida.'); }
    }
    if (x) { S.r[x.id] = rating >= 4.5 ? 'love' : rating >= 3.5 ? 'like' : rating >= 2.5 ? 'seen' : 'no'; done++; }
    if (i % 10 === 0) {
      const st = document.querySelector('[role=status]');
      if (st) st.textContent = 'Importando ' + (i + 1) + ' de ' + list.length + '…';
    }
  }
  save(); fail('Letterboxd: ' + done + ' películas importadas de ' + list.length + '.');
}

/* ---------- eventos ---------- */
let view = 'Inicio', note = '', q = '', spin = 0;

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('sp' in d) return spotify();
  if ('yt' in d) return youtube();
  if ('v' in d) { view = d.v; S.page = 0; }
  if ('k' in d) { S.k = d.k; S.page = 0; }
  if ('more' in d) S.page = (S.page || 0) + 1;
  if ('spin' in d) spin++;
  if (d.a) {
    const id = +d.id;
    if (d.a === 'save') S.saved = S.saved.includes(id) ? S.saved.filter(i => i != id) : S.saved.concat(id);
    else if (S.r[id] === d.a) delete S.r[id];
    else S.r[id] = d.a;
  }
  if (d.duel) { if (d.duel !== 'no') S.r[d.duel] = 'like'; S.duel++; }
  if (d.adj) S.adj[d.adj] = (+S.adj[d.adj] || 0) + (+d.d);
  if ('off' in d) {
    if (b.textContent !== 'Pulsa otra vez') return (b.textContent = 'Pulsa otra vez');
    S = {...S, r:{}, sig:{}, extra:[], saved:[], adj:{}, img:{}, duel:0};
    noCover.clear(); note = 'Datos borrados.';
  }
  save(); render();
});

document.addEventListener('input', e => {
  const k = e.target.dataset.key;
  if (k) { S.keys[k] = e.target.value.trim(); save(); }
});

document.addEventListener('change', e => {
  if (e.target.id === 'csv' && e.target.files && e.target.files[0]) letterboxd(e.target.files[0]);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'q') { q = e.target.value; S.page = 0; render(); }
});

render();
spotifyBack();
