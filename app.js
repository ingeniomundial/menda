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
M|OK Computer|1997|alienación,tecnología,melancolía|Radiohead
M|To Pimp a Butterfly|2015|clase social,política,identidad|Kendrick Lamar
M|EL MAL QUERER|2018|intimidad,identidad,arte,tradición|ROSALÍA
M|Currents Tame Impala|2015|identidad,melancolía,asombro
M|Kind of Blue|1959|calma,arte,asombro|Miles Davis
B|The Stranger|1942|filosofía,alienación,crimen
B|In Cold Blood|1966|investigación,crimen,conducta humana
B|Nineteen Eighty-Four|1949|política,tecnología,medios,tensión
B|Ficciones|1944|poco convencional,filosofía,misterio,asombro
B|Never Let Me Go|2005|melancolía,identidad,tecnología,intimidad
B|Bullshit Jobs|2018|trabajo,clase social,sátira,conducta humana
P|Serial|2014|investigación,crimen,misterio|Serial Productions & The New York Times
P|Radiolab|2002|asombro,investigación,filosofía|WNYC Studios
P|Search Engine|2023|tecnología,investigación,conducta humana|PJ Vogt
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
M|Wish You Were Here|1975|melancolía,alienación,arte|Pink Floyd
M|The Wall|1979|alienación,arte,política|Pink Floyd
M|Abbey Road (2019 Mix)|1969|arte,calma,tradición|The Beatles
M|Sgt. Pepper's Lonely Hearts Club Band|1967|poco convencional,arte,asombro|The Beatles
M|Highway 61 Revisited|1965|poco convencional,política,arte|Bob Dylan
M|Blood On the Tracks|1975|melancolía,intimidad,identidad|Bob Dylan
M|What's Going On|1971|política,clase social,arte|Marvin Gaye
M|Innervisions|1973|arte,identidad,asombro|Stevie Wonder
M|Songs In The Key Of Life|1976|arte,asombro,familia|Stevie Wonder
M|A Love Supreme|1965|arte,filosofía,asombro|John Coltrane
M|Giant Steps (2020 Remaster)|1960|arte,tensión,asombro|John Coltrane
M|Bitches Brew|1970|poco convencional,arte,tensión|Miles Davis
M|In a Silent Way|1969|calma,arte,asombro|Miles Davis
M|The Köln Concert Keith Jarrett|1975|calma,arte,intimidad
M|Head Hunters|1973|arte,asombro,calma|Herbie Hancock
M|The Black Saint and the Sinner Lady|1963|arte,tensión,filosofía|Charles Mingus
M|Astral Weeks|1968|melancolía,asombro,intimidad|Van Morrison
M|Sunday at the Village Vanguard Bill Evans|1961|calma,arte,intimidad
M|Such Sweet Thunder|1957|arte,tradición,humor negro|Duke Ellington
M|Pastel Blues|1965|melancolía,intimidad,tradición|Nina Simone
M|Otis Blue Otis Redding|1965|intimidad,arte,tradición
M|I Never Loved a Man the Way I Love You|1967|intimidad,arte,identidad|Aretha Franklin
M|London Calling (Expanded Edition)|1979|política,tensión,clase social|The Clash
M|Never Mind the Bollocks, Here's the Sex Pistols Sex Pistols|1977|tensión,sátira,política
M|Unknown Pleasures (2019 Digital Master)|1979|alienación,melancolía,tensión|Joy Division
M|The Queen Is Dead|1986|humor negro,melancolía,sátira|The Smiths
M|Hatful of Hollow|1984|melancolía,intimidad,humor negro|The Smiths
M|Automatic for the People R.E.M.|1992|melancolía,intimidad,arte
M|Nevermind Nirvana|1991|alienación,tensión,identidad
M|In Utero Nirvana|1993|tensión,alienación,identidad
M|Kid A|2000|tecnología,alienación,poco convencional|Radiohead
M|In Rainbows|2007|intimidad,melancolía,arte|Radiohead
M|A Moon Shaped Pool|2016|melancolía,alienación,arte|Radiohead
M|Heaven or Las Vegas Cocteau Twins|1990|asombro,arte,calma
M|Spiderland|1991|tensión,alienación,poco convencional|Slint
M|Ágætis Byrjun|1999|asombro,calma,arte|Sigur Rós
M|Homogenic Björk|1997|poco convencional,arte,identidad
M|Vespertine|2001|intimidad,arte,calma|Björk
M|Blue Lines (2012 Mix/Master)|1991|calma,intimidad,arte|Massive Attack
M|Maxinquaye|1995|alienación,tensión,intimidad|Tricky
M|Selected Ambient Works 85-92|1992|calma,tecnología,asombro|Aphex Twin
M|Richard D. James Album|1996|tecnología,poco convencional,tensión|Aphex Twin
M|Syro|2014|tecnología,poco convencional,arte|Aphex Twin
M|Another Green World|1975|arte,asombro,calma|Brian Eno
M|Station to Station (2016 Remaster)|1976|arte,alienación,tensión|David Bowie
M|The Rise and Fall of Ziggy Stardust and the Spiders from Mars (2012 Remaster)|1972|fantasía,arte,identidad|David Bowie
M|Hounds of Love|1985|arte,poco convencional,intimidad|Kate Bush
M|Purple Rain|1984|arte,identidad,asombro|Prince & The Revolution
M|Sign O' The Times|1987|arte,poco convencional,identidad|Prince
M|Off the Wall|1979|arte,calma,asombro|Michael Jackson
M|Back to Black|2006|melancolía,intimidad,tradición|Amy Winehouse
M|good kid, m.A.A.d city|2012|clase social,crimen,identidad|Kendrick Lamar
M|DAMN.|2017|política,identidad,tensión|Kendrick Lamar
M|My Beautiful Dark Twisted Fantasy|2010|arte,identidad,asombro|Kanye West
M|The College Dropout|2004|arte,identidad,humor negro|Kanye West
M|The Miseducation of Lauryn Hill|1998|identidad,familia,arte|Lauryn Hill
M|MTV Unplugged No. 2.0|2002|intimidad,arte,filosofía|Lauryn Hill
M|Illmatic|1994|crimen,clase social,identidad|Nas
M|Enter the Wu-Tang (36 Chambers)|1993|crimen,arte,tensión|Wu-Tang Clan
M|Aquemini|1998|arte,poco convencional,identidad|Outkast
M|The Marshall Mathers LP|2000|tensión,humor negro,identidad|Eminem
M|Channel Orange Frank Ocean|2012|intimidad,melancolía,arte
M|Demon Days|2005|sátira,tecnología,medios|Gorillaz
M|The Suburbs|2010|melancolía,familia,clase social|Arcade Fire
M|Is This It The Strokes|2001|calma,identidad,arte
M|The Lonesome Crowded West Modest Mouse|1997|alienación,melancolía,poco convencional
M|Pinkerton Weezer|1996|intimidad,incomodidad,melancolía
M|Weezer (Blue Album) Weezer|1994|calma,humor negro,arte
M|Either/Or|1997|melancolía,intimidad,arte|Elliott Smith
M|Carrie & Lowell Sufjan Stevens|2015|melancolía,familia,intimidad
M|For Emma, Forever Ago Bon Iver|2007|melancolía,calma,intimidad
M|Yankee Hotel Foxtrot Wilco|2002|poco convencional,melancolía,arte
M|The Magnolia Electric Co.|2003|melancolía,intimidad,tradición|Songs: Ohia
M|Fleet Foxes|2008|tradición,calma,asombro|Fleet Foxes
M|Helplessness Blues|2011|melancolía,tradición,identidad|Fleet Foxes
M|I'm Wide Awake, It's Morning|2005|política,melancolía,intimidad|Bright Eyes
M|The Glow, Pt. 2|2001|poco convencional,asombro,melancolía|The Microphones
M|Have One On Me|2010|arte,tradición,intimidad|Joanna Newsom
M|To Be Kind Swans|2014|tensión,poco convencional,arte
M|Untrue|2007|alienación,melancolía,tecnología|Burial
M|Untilted|2005|tecnología,poco convencional,tensión|Autechre
M|Cosmogramma|2010|poco convencional,asombro,tecnología|Flying Lotus
M|There Is Love in You|2010|calma,arte,intimidad|Four Tet
M|Play Moby|1999|calma,medios,melancolía
M|Moon Safari|1998|calma,asombro,intimidad|Air
M|Premiers Symptômes Air|1997|calma,arte,asombro
M|Random Access Memories|2013|arte,asombro,medios|Daft Punk
M|Alive 2007 Daft Punk|2007|asombro,arte,tecnología
M|Hurry up, We're Dreaming|2011|asombro,melancolía,arte|M83
M|The Fat of the Land The Prodigy|1997|tensión,tecnología,arte
M|Fever Ray Fever Ray|2009|poco convencional,alienación,arte
M|Silent Shout|2006|tecnología,poco convencional,alienación|The Knife
M|The xx The xx|2009|intimidad,calma,melancolía
M|In Colour Jamie xx|2015|arte,calma,melancolía
M|In Waves Jamie xx|2024|calma,arte,melancolía
M|Stranger in the Alps Phoebe Bridgers|2017|melancolía,intimidad,arte
M|Pure Heroine Lorde|2013|identidad,melancolía,arte
M|evermore|2020|melancolía,tradición,intimidad|Taylor Swift
M|Un Verano Sin Ti Bad Bunny|2022|calma,arte,asombro
M|YHLQMDLG Bad Bunny|2020|arte,identidad,calma
M|Motomami Rosalía|2022|poco convencional,arte,identidad
M|El Madrileño C. Tangana|2021|tradición,arte,intimidad
M|Una Semana en el Motor de un Autobús|1998|melancolía,arte,identidad|Los Planetas
M|Descanso Dominical (Bonus Tracks Edition)|1988|arte,melancolía,calma|Mecano
M|Bailar en la cueva|2014|arte,identidad,calma|Jorge Drexler
M|Revés/Yo Soy Café Tacvba|1999|arte,poco convencional,asombro
M|Signos|1986|arte,tensión,identidad|Soda Stereo
M|Bocanada|1999|arte,melancolía,asombro|Gustavo Cerati
M|El Amor Después del Amor|1992|intimidad,arte,calma|Fito Páez
M|Al Final de Este Viaje...|1978|política,arte,intimidad|Silvio Rodríguez
M|Mañana Será Bonito Karol G|2023|calma,arte,identidad
M|Fijación Oral, Vol. 1 Shakira|2005|arte,identidad,calma
M|Limón y Sal|2006|intimidad,arte,calma|Julieta Venegas
M|Hasta la Raíz|2015|tradición,intimidad,arte|Natalia Lafourcade
M|Entren los Que Quieran|2010|política,sátira,clase social|Calle 13
M|Residente|2017|política,identidad,arte|Residente
M|Libertinaje Bersuit Vergarabat|1998|tensión,sátira,clase social
M|MAGDALENE FKA twigs|2019|intimidad,arte,identidad
M|LP1 FKA twigs|2014|intimidad,poco convencional,arte
M|Overgrown James Blake|2013|intimidad,calma,melancolía
M|OIL OF EVERY PEARL'S UN-INSIDES|2018|poco convencional,tecnología,arte|SOPHIE
M|Art Angels Grimes|2015|arte,poco convencional,asombro
M|WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?|2019|melancolía,alienación,arte|Billie Eilish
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
P|This American Life|1995|investigación,conducta humana,medios|This American Life
P|Planet Money|2008|trabajo,clase social,investigación|NPR
P|the memory palace|2008|tradición,melancolía,investigación|Nate DiMeo
P|My Favorite Murder with Karen Kilgariff and Georgia Hardstark|2016|crimen,humor negro,conducta humana|Exactly Right and iHeartPodcasts
P|Stuff You Should Know|2008|investigación,conducta humana,calma|iHeartPodcasts
P|Invisibilia|2015|conducta humana,investigación,poco convencional|NPR
P|The History of Rome|2007|tradición,política,investigación|Mike Duncan
P|Hardcore History|2006|tensión,tradición,investigación
P|The Rest Is Politics|2022|política,medios,sátira|Goalhanger
P|Pod Save America|2017|política,sátira,medios|Pod Save America
P|WTF with Marc Maron Podcast|2009|humor negro,intimidad,medios|Marc Maron
P|Conan O’Brien Needs A Friend|2018|humor negro,intimidad,incomodidad|Team Coco & Earwolf
P|SmartLess|2020|humor negro,medios,incomodidad|Jason Bateman, Sean Hayes, Will Arnett
P|Scriptnotes Podcast|2011|arte,trabajo,investigación|John August and Craig Mazin
P|Song Exploder|2014|arte,trabajo,intimidad|Hrishikesh Hirway
P|Switched on Pop|2014|arte,medios,investigación|Vulture
P|Cocaine & Rhinestones: The History of Country Music|2017|arte,tradición,crimen|Tyler Mahan Coe
P|The Teacher's Pet|2018|crimen,investigación,medios|The Australian
M|EL BAIFO|2026|arte,clase social,tradición|Quevedo
M|fill de la mar (2026)|2026|clase social,política|rels b
M|love love FLAKK|2026|clase social,política|rels b
M|LOS ANGELITOS|2026|arte,clase social,tradición|SAIKO
M|FILIPENSES|2026|clase social,política|La Pantera
M|Afterglow|2026|clase social,política|La Pantera
M|STONE BOY EUROPA|2026|clase social,política|La Pantera
M|LA BRUJA, LA NIÑA Y EL DRAGÓN|2026|intimidad,arte,tradición|Lola Indigo
M|LUX (Complete Works)|2026|intimidad,arte|ROSALÍA
M|Más Cara|2026|arte,clase social,tradición|Bad Gyal
M|HIJOS DE LA RUINA VOL. 4|2026|clase social,política|Recycled J
M|Nouvelle Cuisine Canibal|2026|arte,tensión|Love Of Lesbian
M|Sinfønico|2026|intimidad,arte,tradición|Pablo Alboran
M|Pueblo Salvaje I|2026|intimidad,arte,tradición|Manuel Carrasco
M|Pop Rock|2026|intimidad,arte|Melendi
M|LA MAKETA|2026|intimidad,arte,tradición|Estopa
M|HIJOS DE LA RUINA VOL. 4|2026|clase social,política|Natos y Waor
M|SERIO|2026|clase social,política|Ayax y Prok
M|Mi Querida Señorita (Banda sonora de la película de Netflix)|2026|intimidad,arte|Zahara
M|LENTO TECHNURA|2026|intimidad,arte|Zahara
M|Hecho En Tiempos De Paz (Edición Especial)|2026|arte,tensión|Viva Suecia
M|Manufacturas del Club de la Gente Sola (MCGS)|2026|arte,tensión|Arde Bogotá
M|OMAKASE|2026|arte,clase social,tradición|Alvaro Díaz
M|EL GREEN PRINT: La Saga (Disc 3) - BABYXXITA MOR|2026|arte,clase social,tradición|Alvaro Díaz
M|TURR4ZO|2026|clase social,política|Trueno
M|NO ME ARREPIENTO DE SENTIR TANTO|2026|arte,clase social,tradición|KAROL G
M|EL GREEN PRINT: La Saga (Disc 1) — FEID VS FERXXO|2026|arte,clase social,tradición|Feid
M|EL GREEN PRINT: La Saga (Disc 2) - EL CLUB DE LAS 19 FLORES|2026|arte,clase social,tradición|Feid
M|EL GREEN PRINT: La Saga (Disc 3) - BABYXXITA MOR|2026|arte,clase social,tradición|Feid
M|EL MOCO VERDE|2026|arte,clase social,tradición|Feid
M|DINASTÍA (DELUXE)|2026|tradición,clase social|Peso Pluma
M|A Veces Solo Me Divierto|2026|clase social,política|DUKI
M|La Jangada|2026|tradición,arte|Milo j
M|Live From NPR's Tiny Desk|2026|tradición,arte|Milo j
M|Dai Dai|2026|intimidad,arte|Shakira
M|Maluma - Hits Pa' Siempre|2026|arte,clase social,tradición|Maluma
M|Loco X Volver|2026|arte,clase social,tradición|Maluma
M|OMERTA|2026|arte,clase social,tradición|J Balvin
M|Real Hasta La Muerte II|2026|arte,clase social,tradición|Anuel AA
M|Apambichao, Vol. 2|2026|arte,clase social,tradición|Manuel Turizo
M|Manuel Turizo: Lo Mejor de MT|2026|arte,clase social,tradición|Manuel Turizo
M|Apambichao|2026|arte,clase social,tradición|Manuel Turizo
M|Camilo: El Setlist 2026|2026|intimidad,arte,tradición|Camilo
M|Para Cuando Sean Mayores|2026|intimidad,arte,tradición|Camilo
M|GRUPO FRONTERA - LIVE FROM RED ROCKS (LIVE)|2026|tradición,clase social|Grupo Frontera
M|Con dolor|2026|tradición,clase social|Grupo Frontera
M|DEPR</3$$ED MFKZ|2026|tradición,clase social|Junior H
M|Natanael Cano, Vol.1|2026|tradición,clase social|Natanael Cano
M|BARAJA BENDITA|2026|intimidad,arte|Becky G
M|Futttura Live|2026|intimidad,arte,tradición|TINI
M|Tour_En_Vivo.mp3|2026|intimidad,arte,tradición|Emilia
M|babylona blue|2026|intimidad,arte,tradición|Danny Ocean
M|Norteña|2026|intimidad,arte,tradición|Julieta Venegas
M|Femme Fatale Vol. 2|2026|arte,tensión|Mon Laferte
M|Mon Laferte - Live Sessions from Mexico City|2026|arte,tensión|Mon Laferte
M|Vendrán Suaves Lluvias (y el tiempo prudente)|2026|tradición,intimidad|Silvana Estrada
M|Live At NPR's Tiny Desk|2026|arte,tensión|Carla Morrison
M|Ante el Umbral del Peligro No Siento Temor|2026|clase social,política,tradición,arte|Villano Antillano
M|30 Años|2026|arte,tensión|M-Clan
M|Pop! Magic! Tragedy!|2026|intimidad,arte|Carino
M|RoLorca|2026|intimidad,arte|Carino
M|Donde nada es para tanto|2026|arte,tensión|Ginebras
M|¿Por qué me miráis así?|2026|arte,tensión|La La Love You
M|NEXO|2026|intimidad,arte|Nil Moliner
M|Luz|2026|intimidad,arte,tradición|Antonio José
M|Grandes Éxitos|2026|intimidad,arte|Vanesa Martín
M|Color Fania|2026|tradición,arte|Niña Pastori
M|De Estrella a Estrellas|2026|intimidad,arte|Estrella Morente
M|Leo|2026|intimidad,arte|Estrella Morente
M|Itinerancia|2026|tradición,asombro|Camarón
M|Oral_Abisal|2026|intimidad,arte|Silvia Pérez Cruz
M|CUARTO AZUL|2025|intimidad,arte|Aitana
M|afroLOVA 25'|2025|clase social,política|rels b
M|NATSUKASHII YORU|2025|arte,clase social,tradición|SAIKO
M|VIVIR PA' QUEDARSE|2025|arte,clase social,tradición|JC Reyes
M|NACER DE NUEVO|2025|arte,clase social,tradición|JC Reyes
M|Reinsertado 2.0|2025|clase social,política|Morad
M|TA FACIL|2025|clase social,política|La Pantera
M|NAVE DRAGÓN|2025|intimidad,arte,tradición|Lola Indigo
M|LUX|2025|intimidad,arte|ROSALÍA
M|LO MISMO DE SIEMPRE|2025|tradición,arte|Mora
M|SAN JORGE|2025|clase social,política|Recycled J
M|La Madrugá|2025|clase social,política|DELAOSSA
M|DOLOR DE BARRIO|2025|clase social,política|FERNANDOCOSTA
M|AMOR DE BARRIO|2025|clase social,política|FERNANDOCOSTA
M|DAISY|2025|tecnología,arte|Rusowsky
M|VERANO SAUDADE|2025|intimidad,arte|Judeline
M|Gigante|2025|intimidad,arte,tradición|Leiva
M|10 Noches en Madrid - 25 p*t*s años|2025|intimidad,arte|Dani Martin
M|KM0|2025|intimidad,arte,tradición|Pablo Alboran
M|Pueblo Salvaje II|2025|intimidad,arte,tradición|Manuel Carrasco
M|PO2054AZ (Vol.III)|2025|intimidad,arte,tradición|Sen Senra
M|PO2054AZ|2025|intimidad,arte,tradición|Sen Senra
M|Lento Ternura|2025|intimidad,arte|Zahara
M|Hecho En Tiempos De Paz|2025|arte,tensión|Viva Suecia
M|Trueno - Red Bull Symphonic|2025|clase social,política|Trueno
M|EL ÚLTIMO BAILE|2025|clase social,política|Trueno
M|Tropicoqueta|2025|arte,clase social,tradición|KAROL G
M|DeBÍ TiRAR MáS FOToS|2025|arte,clase social,tradición|Bad Bunny
M|FERXXO VOL X: Sagrado|2025|arte,clase social,tradición|Feid
M|DINASTÍA|2025|tradición,clase social|Peso Pluma
M|5202|2025|clase social,política|DUKI
M|GOTTI B|2025|tradición,arte|Tiago PZK
M|La Vida Era Más Corta|2025|tradición,arte|Milo j
M|166 (DELUXE) retirada|2025|tradición,arte|Milo j
M|ISLAND BOYZ|2025|arte,clase social,tradición|Myke Towers
M|LYKE MIIKE (DELUXE)|2025|arte,clase social,tradición|Myke Towers
M|Cosa Nuestra: Capítulo 0|2025|arte,clase social,tradición|Rauw Alejandro
M|Zootopia 2 (Original Motion Picture Soundtrack)|2025|intimidad,arte|Shakira
M|Anniversary / Oral Fixation (20th) and Pies Descalzos (30th) LIVE|2025|intimidad,arte|Shakira
M|Mixteip|2025|arte,clase social,tradición|J Balvin
M|Stendhal|2025|arte,clase social,tradición|Ozuna
M|Milagro|2025|intimidad,arte,tradición|Sebastian Yatra
M|LO QUE ME FALTA POR LLORAR|2025|tradición,clase social|Grupo Frontera
M|Y Lo Que Viene|2025|tradición,clase social|Grupo Frontera
M|Porque La Demora|2025|tradición,clase social|Natanael Cano
M|Recordando Ariel Camacho (Live)|2025|tradición,clase social|Natanael Cano
M|QUIMERA|2025|tradición,arte|Maria Becerra
M|perfectas|2025|intimidad,arte,tradición|Emilia
M|Babylon Club|2025|intimidad,arte,tradición|Danny Ocean
M|Sinfónico En Tijuana (En Vivo)|2025|intimidad,arte,tradición|Julieta Venegas
M|FEMME FATALE|2025|arte,tensión|Mon Laferte
M|Cancionera|2025|intimidad,arte,tradición|Natalia Lafourcade
M|Vendrán Suaves Lluvias|2025|tradición,intimidad|Silvana Estrada
M|Catalan Graffiti|2025|intimidad,arte|Sidonie
M|BUENASUERTE|2025|intimidad,arte|Miss Caffeina
M|Lilith|2025|intimidad,arte|Carino
M|Jesucrista Superstar|2025|intimidad,arte|Rigoberta Bandini
M|Kaelis|2025|clase social,política|Lía Kali
M|Que nada nos pare (Remixes)|2025|arte,tensión|La La Love You
M|NEXO 09. Alex|2025|intimidad,arte|Nil Moliner
M|12.500 PASOS (al Palau Sant Jordi)|2025|intimidad,arte|Nil Moliner
M|Lo bello y lo roto|2025|intimidad,arte|Beret
M|Casa Mía|2025|intimidad,arte|Vanesa Martín
M|Aguachile|2025|intimidad,arte,tradición|India Martinez
M|EL ÁRBOL DE LA ALEGRÍA|2025|tradición,intimidad|Miguel Poveda
M|Desglaç (Versió de luxe - Remasteritzat 2025)|2025|tradición,intimidad|Miguel Poveda
M|Coplas del Querer (Edición 15ºAniversario / Remasterizado 2025)|2025|tradición,intimidad|Miguel Poveda
M|Sílvia & Salvador|2025|intimidad,arte|Silvia Pérez Cruz
M|BUENAS NOCHES|2024|arte,clase social,tradición|Quevedo
M|a new star (1 9 9 3)|2024|clase social,política|rels b
M|nostalgia EP|2024|clase social,política|rels b
M|SAKURA|2024|arte,clase social,tradición|SAIKO
M|KM 33|2024|arte,clase social,tradición|JC Reyes
M|UNA SEMANA INCREÍBLE|2024|clase social,política|La Pantera
M|LAGRIMAS DE UN MALEANTE|2024|arte,clase social,tradición|Omar Montes
M|GRX|2024|intimidad,arte,tradición|Lola Indigo
M|Madrid City [Versions]|2024|intimidad,arte|Ana Mena
M|La Joia|2024|arte,clase social,tradición|Bad Gyal
M|PRELUDIO|2024|clase social,política|Recycled J
M|Bodhiria|2024|intimidad,arte|Judeline
M|FIGURANTES|2024|arte,tensión|Vetusta Morla
M|Ejército de salvación|2024|arte,tensión|Love Of Lesbian
M|El Último Día de Nuestras Vidas|2024|intimidad,arte|Dani Martin
M|La Última Flecha. Directo Estadio Santiago Bernabéu, Madrid|2024|intimidad,arte,tradición|Manuel Carrasco
M|Estopía|2024|intimidad,arte,tradición|Estopa
M|PO2054AZ (Vol.II)|2024|intimidad,arte,tradición|Sen Senra
M|Mal de amores|2024|clase social,política|Natos y Waor
M|SAYONARA|2024|arte,clase social,tradición|Alvaro Díaz
M|SAYONARA: FINALES ALTERNOS|2024|arte,clase social,tradición|Alvaro Díaz
M|LOS 9 DE FERXXO Y SKY ROMPIENDO|2024|arte,clase social,tradición|Feid
M|MANIFESTING 20-05|2024|arte,clase social,tradición|Feid
M|ÉXODO|2024|tradición,clase social|Peso Pluma
M|AMERI|2024|clase social,política|DUKI
M|Ta Te Ti|2024|clase social,política|DUKI
M|en dormir sin Madrid (deluxe)|2024|clase social,política|Bizarrap
M|GOTTI A|2024|tradición,arte|Tiago PZK
M|18 (En Vivo Estadio de Morón)|2024|tradición,arte|Milo j
M|166|2024|tradición,arte|Milo j
M|Live Set 2 - 1 1 1|2024|tradición,arte|Milo j
M|en dormir sin Madrid (deluxe)|2024|tradición,arte|Milo j
M|LYKE MIIKE|2024|arte,clase social,tradición|Myke Towers
M|LA PANTERA NEGRA|2024|arte,clase social,tradición|Myke Towers
M|LA PANTERA NEGRA (DELUXE)|2024|arte,clase social,tradición|Myke Towers
M|CASSETTE 01|2024|arte,clase social,tradición|Myke Towers
M|Cosa Nuestra|2024|arte,clase social,tradición|Rauw Alejandro
M|Las Mujeres Ya No Lloran|2024|intimidad,arte|Shakira
M|1 OF 1|2024|arte,clase social,tradición|Maluma
M|Rayo|2024|arte,clase social,tradición|J Balvin
M|201|2024|arte,clase social,tradición|Manuel Turizo
M|Los Domingos|2024|intimidad,arte,tradición|Sebastian Yatra
M|cuatro|2024|intimidad,arte,tradición|Camilo
M|tres|2024|intimidad,arte,tradición|Camilo
M|dos|2024|intimidad,arte,tradición|Camilo
M|un|2024|intimidad,arte,tradición|Camilo
M|JUGANDO A QUE NO PASA NADA|2024|tradición,clase social|Grupo Frontera
M|MALA MÍA|2024|tradición,clase social|Grupo Frontera
M|ENCUENTROS|2024|intimidad,arte|Becky G
M|boomerang (The Remixes)|2024|intimidad,arte|Becky G
M|un mechón de pelo|2024|intimidad,arte,tradición|TINI
M|REFLEXA|2024|intimidad,arte,tradición|Danny Ocean
M|venequia.|2024|intimidad,arte,tradición|Danny Ocean
M|El Viaje|2024|intimidad,arte,tradición|Luis Fonsi
M|Nadie Nos Va A Extrañar (Banda Sonora De La Serie Original De Prime)|2024|intimidad,arte,tradición|Julieta Venegas
M|Natalia Lafourcade Live at Carnegie Hall|2024|intimidad,arte,tradición|Natalia Lafourcade
M|Miss Misogyny|2024|clase social,política,tradición,arte|Villano Antillano
M|Elige Tu Propia Aventura|2024|intimidad,arte,tradición|Carolina Durante
M|TANTO POR HACER|2024|intimidad,arte|Carino
M|Lugar Paraíso (y el tuyo)|2024|intimidad,arte|Nil Moliner
M|Lugar Paraíso (Versiones de Invierno)|2024|intimidad,arte|Nil Moliner
M|Te Traigo Flores|2024|intimidad,arte,tradición|Antonio José
M|La Partida|2024|intimidad,arte|Miki Núñez
M|Feliz Navidad|2024|tradición,arte|Niña Pastori
M|Raíz Nunca Me Fui|2024|tradición,arte|Niña Pastori
M|Poema del Cante Jondo|2024|tradición,intimidad|Miguel Poveda
M|Universo De Ley|2024|intimidad,arte,tradición|Rosario
M|Las Voces De Rosario|2024|intimidad,arte,tradición|Rosario
M|DONDE QUIERO ESTAR|2023|arte,clase social,tradición|Quevedo
M|alpha|2023|intimidad,arte|Aitana
M|afroLOVA 23'|2023|clase social,política|rels b
M|Saliendo del Planeta|2023|arte,clase social,tradición|SAIKO
M|Reinsertado|2023|clase social,política|Morad
M|ZIZOU|2023|clase social,política|Morad
M|Otras Canciones Pa´ Ti|2023|clase social,política|La Pantera
M|LONDON BLUE|2023|clase social,política|La Pantera
M|EL DRAGÓN|2023|intimidad,arte,tradición|Lola Indigo
M|Perreo Indigo|2023|intimidad,arte,tradición|Lola Indigo
M|Pussy Power|2023|intimidad,arte,tradición|Lola Indigo
M|Broken Hearts Club|2023|intimidad,arte,tradición|Lola Indigo
M|bellodrama|2023|intimidad,arte|Ana Mena
M|RR|2023|intimidad,arte|ROSALÍA
M|ESTRELLA|2023|tradición,arte|Mora
M|CASANOVA|2023|clase social,política|Recycled J
M|CASANOVA DELUXE|2023|clase social,política|Recycled J
M|La cuarta hoja (Extended Version)|2023|intimidad,arte,tradición|Pablo Alboran
M|Hay Que Vivir El Momento - Directo Estadio La Cartuja Sevilla|2023|intimidad,arte,tradición|Manuel Carrasco
M|20 Años Sin Noticias|2023|intimidad,arte|Melendi
M|ESTOPA (ACOUSTIC HOME sessions)|2023|intimidad,arte,tradición|Estopa
M|PO2054AZ (Vol.I)|2023|intimidad,arte,tradición|Sen Senra
M|El Amor De La Clase Que Sea (Edición Especial)|2023|arte,tensión|Viva Suecia
M|COWBOYS DE LA A3|2023|arte,tensión|Arde Bogotá
M|BIEN O MAL EN VIVO|2023|clase social,política|Trueno
M|MAÑANA SERÁ BONITO (BICHOTA SEASON)|2023|arte,clase social,tradición|KAROL G
M|MAÑANA SERÁ BONITO|2023|arte,clase social,tradición|KAROL G
M|nadie sabe lo que va a pasar mañana|2023|arte,clase social,tradición|Bad Bunny
M|FERXXOCALIPSIS|2023|arte,clase social,tradición|Feid
M|MOR, No Le Temas a La Oscuridad|2023|arte,clase social,tradición|Feid
M|GÉNESIS|2023|tradición,clase social|Peso Pluma
M|Antes de Ameri|2023|clase social,política|DUKI
M|en dormir sin Madrid|2023|clase social,política|Bizarrap
M|Portales (Deluxe Edition)|2023|tradición,arte|Tiago PZK
M|111|2023|tradición,arte|Milo j
M|en dormir sin Madrid|2023|tradición,arte|Milo j
M|511|2023|tradición,arte|Milo j
M|LVEU: VIVE LA TUYA...NO LA MIA|2023|arte,clase social,tradición|Myke Towers
M|LA VIDA ES UNA|2023|arte,clase social,tradición|Myke Towers
M|Icy Hot|2023|arte,clase social,tradición|Myke Towers
M|Sweet & Sour|2023|arte,clase social,tradición|Myke Towers
M|PLAYA SATURNO|2023|arte,clase social,tradición|Rauw Alejandro
M|SATURNO|2023|arte,clase social,tradición|Rauw Alejandro
M|RR|2023|arte,clase social,tradición|Rauw Alejandro
M|Don Juan|2023|arte,clase social,tradición|Maluma
M|Arcangel Es Chota|2023|arte,clase social,tradición|Anuel AA
M|Glock, Glock, Glock|2023|arte,clase social,tradición|Anuel AA
M|Cosmo|2023|arte,clase social,tradición|Ozuna
M|Ozu Vivo (Live)|2023|arte,clase social,tradición|Ozuna
M|Afro|2023|arte,clase social,tradición|Ozuna
M|2000|2023|arte,clase social,tradición|Manuel Turizo
M|De Adentro Pa Afuera|2023|intimidad,arte,tradición|Camilo
M|El Comienzo|2023|tradición,clase social|Grupo Frontera
M|$AD BOYZ 4 LIFE II|2023|tradición,clase social|Junior H
M|Nata Montana|2023|tradición,clase social|Natanael Cano
M|ESQUINAS|2023|intimidad,arte|Becky G
M|Arranca (Remixes) (feat. Omega)|2023|intimidad,arte|Becky G
M|People (feat. Becky G) (Remixes)|2023|intimidad,arte|Becky G
M|Cupido|2023|intimidad,arte,tradición|TINI
M|ACOUSTIC SESSION|2023|tradición,arte|Maria Becerra
M|.mp3|2023|intimidad,arte,tradición|Emilia
M|Autopoiética|2023|arte,tensión|Mon Laferte
M|Marc, Axel y Jes|2023|intimidad,arte|Sidonie
M|Shanghái Baby|2023|intimidad,arte|Miss Caffeina
M|Pequeños Grandes Éxitos|2023|arte,tensión|IZAL
M|¿Quién es Billie Max?|2023|arte,tensión|Ginebras
M|Contra Todo Pronóstico|2023|clase social,política|Lía Kali
M|Blockbuster|2023|arte,tensión|La La Love You
M|Lugar Paraíso|2023|intimidad,arte|Nil Moliner
M|El Pacto|2023|intimidad,arte,tradición|Antonio José
M|Setlist - Gira 121|2023|intimidad,arte|Miki Núñez
M|121|2023|intimidad,arte|Miki Núñez
M|Camino|2023|tradición,arte|Niña Pastori
M|ESTRELLA & RAFAEL|2023|intimidad,arte|Estrella Morente
M|Toda la vida, un día|2023|intimidad,arte|Silvia Pérez Cruz
F|Avengers: Doomsday|2026|tecnología,asombro,fantasía,tensión
F|You Can See Everything|2026|intimidad,identidad
F|The Hunger Games: Sunrise on the Reaping|2026|tensión,crimen,tecnología,asombro
F|Jailer 2|2026|intimidad,identidad
F|Dune: Part Three|2026|tensión,crimen,intimidad,melancolía
F|Scene|2026|intimidad,identidad
F|Clayface|2026|tensión,misterio,crimen,tecnología
F|The Odyssey|2026|fantasía,asombro,tensión
F|Wildwood|2026|fantasía,asombro,familia,tensión
F|Godzilla Minus Zero|2026|intimidad,identidad
F|Ramayana|2026|intimidad,identidad
F|Eetha|2026|intimidad,identidad
F|Spider-Man: Brand New Day|2026|tecnología,asombro,familia,tensión
F|Maatrubhumi: May War Rest in Peace|2026|intimidad,identidad
F|Ebenezer|2026|intimidad,identidad
F|Obsession|2025|intimidad,identidad
F|Wicker|2026|humor negro,sátira,intimidad,melancolía
F|O.M: Operation Mole|2026|intimidad,identidad
F|Wild Horse Nine|2026|intimidad,identidad
F|Primetime|2026|intimidad,identidad
F|I Play Rocky|2026|intimidad,identidad
F|The Further Mis-Adventures of Cliff Booth|2026|intimidad,identidad
F|Resident Evil|2026|intimidad,identidad
F|Street Fighter|2026|fantasía,familia,tensión,asombro
F|King|2026|intimidad,identidad
F|La bola negra|2026|intimidad,identidad
F|Drishyam: The Conclusion|2026|intimidad,identidad
F|The Mosquito Bowl|2026|intimidad,identidad
F|Hexed|2026|intimidad,identidad
F|Backrooms|2026|tensión,misterio,tecnología,asombro
F|Verity|2026|tensión,crimen,intimidad,melancolía
F|The End of Oak Street|2026|tecnología,asombro,tensión,política
F|Baththa|2026|intimidad,identidad
F|Heart of the Beast|2026|tensión,crimen,asombro
F|Dorothy|2026|intimidad,identidad
F|The Invite|2026|humor negro,sátira,arte,identidad
F|Werwulf|2026|intimidad,identidad
F|Steps|2026|intimidad,identidad
F|Hanuman Ansh|2026|intimidad,identidad
F|Yeh Prem Mol Liya|2026|intimidad,identidad
F|Ray Gunn|2026|crimen,misterio,tecnología,asombro
F|Aakasamlo Oka Tara|2026|tecnología,asombro
F|Project Hail Mary|2026|tecnología,asombro,tensión,medios
F|Avengers Endgame: Encore|2026|intimidad,identidad
F|Ranabaali|2026|intimidad,identidad
F|Other Mommy|2026|intimidad,identidad
F|Digger|2026|humor negro,sátira,tecnología,asombro
F|Buddy|2026|intimidad,identidad
F|Behemoth!|2026|intimidad,identidad
F|Mookuthi Amman 2|2026|intimidad,identidad
F|Guarding Stars|2026|intimidad,identidad
F|The Cat in the Hat|2026|humor negro,sátira,fantasía,asombro
F|Disclosure Day|2026|tecnología,asombro,política,tensión
F|Mr. Irrelevant|2026|tradición,identidad,tensión,trabajo
F|The Man with the Bag|2026|humor negro,sátira,tensión,asombro
F|The Dog Stars|2026|tecnología,asombro,tensión
F|Club Kid|2026|intimidad,identidad
F|Whalefall|2026|tensión,crimen
F|Dhurandhar: The Revenge|2026|intimidad,identidad
F|Elsinore|2026|intimidad,identidad
F|Udta Teer|2026|intimidad,identidad
F|Madden|2026|tradición,identidad,tensión,trabajo
F|Weapons|2025|tensión,misterio,fantasía,asombro
F|Gunmaaster G9|2026|intimidad,identidad
F|Toxic|2026|tensión,crimen,misterio,asombro
F|Jumanji: Open World|2026|humor negro,sátira,fantasía,asombro
F|Heartland|2026|intimidad,identidad
F|Paper Tiger|2026|crimen,misterio
F|Love of Your Life|2026|intimidad,identidad
F|Artificial|2026|intimidad,identidad
F|How to Rob a Bank|2026|intimidad,identidad
F|Sense and Sensibility|2026|intimidad,identidad
F|The Drama|2026|humor negro,sátira,intimidad,melancolía
F|Klara and the Sun|2026|tecnología,asombro,tensión,política
F|Hope|2026|tensión,crimen,tecnología,asombro
F|In a Holidaze|2026|intimidad,identidad
F|Breeder|2026|intimidad,identidad
F|Mirzapur|2026|intimidad,identidad
F|Ali G: Who Iz I?|2026|intimidad,identidad
F|Josephine|2026|tensión,crimen,tradición,identidad
F|Coyote vs. Acme|2026|humor negro,sátira,fantasía,familia
F|Dhurandhar|2025|intimidad,identidad
F|Forgotten Island|2026|intimidad,identidad
F|Daayra|2026|intimidad,identidad
F|Violent Night 2|2026|crimen,misterio,humor negro,sátira
F|Focker In-Law|2026|humor negro,sátira
F|Animals|2026|tensión,crimen,misterio,arte
F|Michael|2026|tradición,identidad,arte,medios
F|Fjord|2026|intimidad,identidad
F|The Social Reckoning|2026|tensión,crimen,tradición,identidad
F|Possible Love|2026|intimidad,identidad
F|The Paradise|2026|intimidad,identidad
F|Ghost Soldier|2026|intimidad,identidad
F|One Battle After Another|2025|tensión,misterio,crimen,humor negro
F|Tony|2026|intimidad,identidad
F|Premada Oorali|2026|intimidad,identidad
F|The Vvaan: Force of the Forrest|2026|intimidad,identidad
F|Vishwanath & Sons|2026|intimidad,identidad
F|The Cycle|2026|intimidad,identidad
F|I'm Game|2026|intimidad,identidad
F|John Doe|2026|intimidad,identidad
F|The Uprising|2026|tensión,asombro
F|Practical Magic 2|2026|humor negro,sátira,intimidad,melancolía
F|The Debut|2026|humor negro,sátira,arte
F|A Dog's Perfect Christmas|2026|intimidad,identidad
F|Bouma|2026|intimidad,identidad
F|Pressure|2026|política,tensión
F|Nayyi Navelli|2026|intimidad,identidad
F|Bad Apples|2025|intimidad,identidad
F|Vrushakarma|2026|intimidad,identidad
F|By Any Means|2026|tensión,crimen,misterio,tradición
F|KPop Demon Hunters|2025|fantasía,asombro,familia,tensión
F|Bethlehem Kudumba Unit|2026|intimidad,identidad
F|Way of the Warrior Kid|2026|familia,medios
F|Toy Story 5|2026|humor negro,sátira,fantasía,familia
F|Give Me Some Sugah|2026|intimidad,identidad
F|Bad Day|2026|intimidad,identidad
F|The Death of Robin Hood|2026|tensión,crimen
F|Hokum|2026|tensión,misterio,medios,tradición
F|The Angry Birds Movie 3|2026|humor negro,sátira,fantasía,familia
F|Insidious: Out of the Further|2026|tensión,misterio,crimen
F|Prahaar: The Untold Story of Ujjwal Nikam|2026|intimidad,identidad
F|Drummer Boy|2026|intimidad,identidad
F|Supergirl|2026|tecnología,asombro,tensión,política
F|Marty Supreme|2025|intimidad,identidad
F|Jimmy|2026|intimidad,identidad
F|The Sheep Detectives|2026|tensión,crimen,misterio,humor negro
F|Masters of the Universe|2026|humor negro,sátira,intimidad,melancolía
F|Clashing Through the Snow|2026|intimidad,identidad
F|Your Mother Your Mother Your Mother|2026|intimidad,identidad
F|Karuppu|2026|fantasía,asombro,tensión,política
F|Confession|2026|intimidad,identidad
F|Teenage Sex and Death at Camp Miasma|2026|intimidad,identidad
F|NAZA|2026|intimidad,identidad
F|Avatar: Fire and Ash|2025|intimidad,melancolía,tecnología,asombro
F|Immortal|2026|intimidad,identidad
F|418|2026|intimidad,identidad
F|Evil Dead Burn|2026|tensión,misterio,política,medios
F|The Only Living Pickpocket in New York|2026|intimidad,identidad
F|Fatherland|2026|intimidad,identidad
F|Tenzing|2026|tradición,identidad
F|Scream 7|2026|tensión,misterio,crimen,política
F|Remain|2026|tensión,crimen,intimidad,melancolía
F|28 Years Later: The Bone Temple|2026|tensión,misterio,tecnología,asombro
F|Batman: Knightfall|2026|intimidad,identidad
F|The Super Mario Galaxy Movie|2026|humor negro,sátira,tecnología,asombro
F|Train|2026|tensión,crimen,asombro
F|Vibe|2026|intimidad,identidad
F|Proxies|2026|intimidad,identidad
F|Moana|2026|fantasía,asombro,familia,tensión
S|Nation's Dumbest|2026|intimidad,identidad
S|Billy Joel: And So It Goes|2025|arte,intimidad,identidad
S|The Celebrity Traitors|2025|intimidad,identidad
S|Solar System|2024|intimidad,identidad
S|Witch Hat Atelier|2026|fantasía,asombro,familia,tensión
S|Me and Thee|2025|crimen,misterio,humor negro,sátira
S|Reset|2025|intimidad,melancolía
S|Dirty Business|2026|intimidad,identidad
S|The Pitt|2025|intimidad,identidad
S|Радар|2026|tensión,crimen,fantasía,asombro
S|Dexter: Resurrection|2025|crimen,misterio
S|Leap Day|2025|tensión,crimen
S|Century of Love|2024|intimidad,melancolía,tensión,asombro
S|Asia|2024|asombro,intimidad,identidad
S|My Magic Prophecy|2025|crimen,misterio,intimidad,melancolía
S|Red Bull Soapbox Race|2025|tensión,trabajo
S|Castle Impossible|2025|intimidad,identidad
S|Star Wars: Maul - Shadow Lord|2026|intimidad,identidad
S|Prime News|2024|intimidad,identidad
S|LOL: Last One Laughing UK|2025|humor negro,sátira
S|Boys in Love|2025|humor negro,sátira,intimidad,melancolía
S|Lover Merman|2025|intimidad,melancolía,fantasía,asombro
S|Big Brother|2025|intimidad,identidad
S|The Heart Killers|2024|humor negro,sátira,intimidad,melancolía
S|Big Cats 24/7|2024|asombro,intimidad,identidad
S|Revenged Love|2025|intimidad,melancolía
S|Heated Rivalry|2025|intimidad,melancolía,tensión,trabajo
S|Khemjira|2025|tensión,misterio,intimidad,melancolía
S|World War II with Tom Hanks|2026|política,tensión,tradición,identidad
S|MobLand|2025|crimen,misterio
S|Glass Heart|2025|arte,intimidad,identidad
S|Blue Box|2024|humor negro,sátira,fantasía,familia
S|Celtics City|2025|tensión,trabajo
S|Ticket to Heaven|2026|intimidad,melancolía
S|Empathie|2025|intimidad,identidad
S|Teach You a Lesson|2026|tensión,asombro
S|Long Way Home|2025|tensión,asombro
S|Tucci in Italy|2025|asombro,arte
S|Underdogs|2025|humor negro,sátira,asombro
S|Small Prophets|2026|humor negro,sátira,fantasía,asombro
S|Smoking Behind the Supermarket with You|2026|humor negro,sátira,intimidad,melancolía
S|Friendly Rivalry|2025|tensión,crimen,misterio
S|Hazardous History with Henry Winkler|2025|tensión,crimen,humor negro,sátira
S|Bon Appétit, Your Majesty|2025|tradición,identidad,arte
S|The UnXplained: Mysteries of the Universe|2024|intimidad,identidad
S|Jo Nesbøs Harry Hole|2026|tensión,crimen
S|Wyatt Earp and the Cowboy War|2024|tradición,identidad
S|The Judge from Hell|2024|crimen,misterio,fantasía,asombro
S|James May's Great Explorers|2025|asombro,intimidad,identidad
S|Mr. Plankton|2024|intimidad,melancolía
S|Clevatess|2025|fantasía,asombro,familia,tensión
S|Our Unwritten Seoul|2025|intimidad,melancolía
S|Scrubs|2026|humor negro,sátira
S|Had I Not Seen the Sun|2025|intimidad,identidad
S|Pluribus|2025|tensión,crimen
S|Heweliusz|2025|tradición,identidad
S|Vitrerie Joyal|2026|humor negro,sátira
S|Patience|2025|crimen,misterio
S|Destination X|2025|intimidad,identidad
S|How Disney Built America|2024|tradición,identidad
S|Perfect 10 Liners|2024|humor negro,sátira,intimidad,melancolía
S|The Ex-Morning|2025|humor negro,sátira,intimidad,melancolía
S|Leonardo da Vinci|2024|tradición,identidad
S|Walking with Dinosaurs|2025|tradición,identidad,asombro
S|What Comes After Love|2024|intimidad,melancolía
S|Adolescence|2025|crimen,misterio
S|The Traitors Ireland|2025|intimidad,identidad
S|Hunyadi|2025|intimidad,identidad
S|Million Dollar Secret|2025|tensión,asombro
S|Dutton Ranch|2026|tradición,tensión
S|Daemons of the Shadow Realm|2026|fantasía,asombro,familia,tensión
S|The Dinosaurs|2026|asombro,intimidad,identidad
S|NCIS: New York|2026|crimen,misterio,tensión,asombro
S|Ann Droid|2026|humor negro,sátira
S|The Icons That Built America|2024|intimidad,identidad
S|Last Samurai Standing|2025|tensión,asombro,tradición,identidad
S|Ar y Ffin|2024|crimen,misterio
S|Police 24/7|2024|intimidad,identidad
S|Pop Culture Jeopardy!|2024|arte,intimidad,identidad
S|The Ossan Newbie Adventurer, Trained to Death by the Most Powerful Party, Became Invincible|2024|fantasía,asombro,familia,tensión
S|When the Phone Rings|2024|intimidad,melancolía,misterio
S|The Boyfriend|2024|intimidad,melancolía
S|Little Disasters|2025|tensión,crimen
S|In the Eye of the Storm|2024|tensión,asombro,tradición,identidad
S|No Gain No Love|2024|humor negro,sátira,intimidad,melancolía
S|Dating Naked UK|2024|intimidad,melancolía
S|Widow's Bay|2026|tensión,misterio,humor negro,sátira
S|Fourever You|2024|intimidad,melancolía
S|Northwoods Survival|2024|tensión,asombro
S|Harry Potter: Wizards of Baking|2024|arte,intimidad,identidad
S|Churchill at War|2024|política,tensión,tradición,identidad
S|Memoir of Rati|2025|intimidad,melancolía,tradición,identidad
S|The Takedown: American Aryans|2025|intimidad,identidad
S|American Manhunt: Osama bin Laden|2025|intimidad,identidad
S|History's Deadliest with Ving Rhames|2026|tradición,identidad
S|Mystery Island|2023|misterio,intimidad,identidad
S|Knife Edge: Chasing Michelin Stars|2025|arte,intimidad,identidad
S|Dead Ahead|2025|humor negro,sátira
S|Beyond the Bar|2025|política,conducta humana
S|Veronika|2024|tensión,crimen
S|Shifting Gears|2025|humor negro,sátira
S|Nine Bodies in a Mexican Morgue|2025|tensión,crimen,misterio
S|Geek Girl|2024|humor negro,sátira,intimidad,melancolía
S|4 Minutes|2024|intimidad,melancolía
S|Secret Service|2026|tensión,política
S|Prison Chronicles|2024|crimen,misterio,tradición,identidad
S|Worst Ex Ever|2024|crimen,misterio
S|The Real Murders on Elm Street|2024|crimen,misterio
S|Secret Level|2024|tensión,asombro
S|Can You Keep a Secret?|2026|humor negro,sátira`;
const C = CATALOG.split('\n').filter(Boolean).map((l, id) => {
  const p = l.split('|');
  return {id, k:p[0], t:p[1], y:+p[2], g:p[3].split(','), a:p[4] || ''};
});
/* Portadas verificadas una a una contra la ficha (titulo, año y, en discos, artista).
   Solo se pinta la portada si es la de esa entrada exacta; si no, el titulo sobre color. */
const COVERS = {"6":"https://static.tvmaze.com/uploads/images/original_untouched/326/816434.jpg","7":"https://static.tvmaze.com/uploads/images/original_untouched/192/482341.jpg","8":"https://static.tvmaze.com/uploads/images/original_untouched/548/1371406.jpg","9":"https://static.tvmaze.com/uploads/images/original_untouched/564/1410775.jpg","302":"https://static.tvmaze.com/uploads/images/original_untouched/4/11341.jpg","303":"https://static.tvmaze.com/uploads/images/original_untouched/504/1260189.jpg","304":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg","305":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253515.jpg","306":"https://static.tvmaze.com/uploads/images/original_untouched/2/5589.jpg","307":"https://static.tvmaze.com/uploads/images/original_untouched/503/1259794.jpg","308":"https://static.tvmaze.com/uploads/images/original_untouched/0/1389.jpg","309":"https://static.tvmaze.com/uploads/images/original_untouched/4/11724.jpg","310":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253509.jpg","311":"https://static.tvmaze.com/uploads/images/original_untouched/55/138892.jpg","312":"https://static.tvmaze.com/uploads/images/original_untouched/2/5480.jpg","313":"https://static.tvmaze.com/uploads/images/original_untouched/6/15172.jpg","314":"https://static.tvmaze.com/uploads/images/original_untouched/6/15762.jpg","315":"https://static.tvmaze.com/uploads/images/original_untouched/397/992910.jpg","316":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253511.jpg","317":"https://static.tvmaze.com/uploads/images/original_untouched/0/2245.jpg","318":"https://static.tvmaze.com/uploads/images/original_untouched/0/2313.jpg","319":"https://static.tvmaze.com/uploads/images/original_untouched/496/1242352.jpg","320":"https://static.tvmaze.com/uploads/images/original_untouched/398/996733.jpg","321":"https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg","322":"https://static.tvmaze.com/uploads/images/original_untouched/453/1134275.jpg","323":"https://static.tvmaze.com/uploads/images/original_untouched/455/1138151.jpg","324":"https://static.tvmaze.com/uploads/images/original_untouched/397/994197.jpg","325":"https://static.tvmaze.com/uploads/images/original_untouched/632/1580063.jpg","326":"https://static.tvmaze.com/uploads/images/original_untouched/193/482599.jpg","327":"https://static.tvmaze.com/uploads/images/original_untouched/625/1563397.jpg","328":"https://static.tvmaze.com/uploads/images/original_untouched/501/1253490.jpg","329":"https://static.tvmaze.com/uploads/images/original_untouched/490/1226764.jpg","330":"https://static.tvmaze.com/uploads/images/original_untouched/156/391025.jpg","331":"https://static.tvmaze.com/uploads/images/original_untouched/196/490640.jpg","332":"https://static.tvmaze.com/uploads/images/original_untouched/62/156270.jpg","333":"https://static.tvmaze.com/uploads/images/original_untouched/398/996611.jpg","334":"https://static.tvmaze.com/uploads/images/original_untouched/498/1246087.jpg","335":"https://static.tvmaze.com/uploads/images/original_untouched/48/122213.jpg","336":"https://static.tvmaze.com/uploads/images/original_untouched/171/428042.jpg","337":"https://static.tvmaze.com/uploads/images/original_untouched/179/448007.jpg","338":"https://static.tvmaze.com/uploads/images/original_untouched/405/1014385.jpg","339":"https://static.tvmaze.com/uploads/images/original_untouched/1/4886.jpg","340":"https://static.tvmaze.com/uploads/images/original_untouched/199/499692.jpg","341":"https://static.tvmaze.com/uploads/images/original_untouched/405/1012593.jpg","342":"https://static.tvmaze.com/uploads/images/original_untouched/641/1604425.jpg","343":"https://static.tvmaze.com/uploads/images/original_untouched/9/22970.jpg","344":"https://static.tvmaze.com/uploads/images/original_untouched/189/472887.jpg","345":"https://static.tvmaze.com/uploads/images/original_untouched/206/517241.jpg","346":"https://static.tvmaze.com/uploads/images/original_untouched/6/17102.jpg","347":"https://static.tvmaze.com/uploads/images/original_untouched/4/11842.jpg","349":"https://static.tvmaze.com/uploads/images/original_untouched/481/1204341.jpg","350":"https://static.tvmaze.com/uploads/images/original_untouched/2/5134.jpg","351":"https://static.tvmaze.com/uploads/images/original_untouched/467/1167896.jpg","352":"https://static.tvmaze.com/uploads/images/original_untouched/338/846049.jpg","353":"https://static.tvmaze.com/uploads/images/original_untouched/500/1250735.jpg","354":"https://static.tvmaze.com/uploads/images/original_untouched/83/207960.jpg","355":"https://static.tvmaze.com/uploads/images/original_untouched/636/1592247.jpg","356":"https://static.tvmaze.com/uploads/images/original_untouched/437/1093345.jpg","357":"https://static.tvmaze.com/uploads/images/original_untouched/31/78286.jpg","358":"https://static.tvmaze.com/uploads/images/original_untouched/485/1213250.jpg","359":"https://static.tvmaze.com/uploads/images/original_untouched/311/778348.jpg","360":"https://static.tvmaze.com/uploads/images/original_untouched/405/1012627.jpg","361":"https://static.tvmaze.com/uploads/images/original_untouched/626/1566363.jpg","362":"https://static.tvmaze.com/uploads/images/original_untouched/641/1604427.jpg","363":"https://static.tvmaze.com/uploads/images/original_untouched/637/1594614.jpg","364":"https://static.tvmaze.com/uploads/images/original_untouched/633/1584696.jpg","365":"https://static.tvmaze.com/uploads/images/original_untouched/2/6140.jpg","366":"https://static.tvmaze.com/uploads/images/original_untouched/221/554447.jpg","367":"https://static.tvmaze.com/uploads/images/original_untouched/178/446548.jpg","368":"https://static.tvmaze.com/uploads/images/original_untouched/11/27792.jpg","369":"https://static.tvmaze.com/uploads/images/original_untouched/11/27814.jpg","370":"https://static.tvmaze.com/uploads/images/original_untouched/29/74582.jpg","371":"https://static.tvmaze.com/uploads/images/original_untouched/485/1214095.jpg","372":"https://static.tvmaze.com/uploads/images/original_untouched/632/1582290.jpg","373":"https://static.tvmaze.com/uploads/images/original_untouched/508/1270295.jpg","374":"https://static.tvmaze.com/uploads/images/original_untouched/504/1262352.jpg","375":"https://static.tvmaze.com/uploads/images/original_untouched/579/1448426.jpg","377":"https://static.tvmaze.com/uploads/images/original_untouched/461/1154695.jpg","379":"https://static.tvmaze.com/uploads/images/original_untouched/376/940830.jpg","380":"https://static.tvmaze.com/uploads/images/original_untouched/529/1324751.jpg","381":"https://static.tvmaze.com/uploads/images/original_untouched/62/155947.jpg","382":"https://static.tvmaze.com/uploads/images/original_untouched/247/617874.jpg","383":"https://static.tvmaze.com/uploads/images/original_untouched/9/23740.jpg","384":"https://static.tvmaze.com/uploads/images/original_untouched/469/1172617.jpg","385":"https://static.tvmaze.com/uploads/images/original_untouched/23/57833.jpg","386":"https://static.tvmaze.com/uploads/images/original_untouched/279/698224.jpg","387":"https://static.tvmaze.com/uploads/images/original_untouched/280/700805.jpg","388":"https://static.tvmaze.com/uploads/images/original_untouched/249/624534.jpg","389":"https://static.tvmaze.com/uploads/images/original_untouched/80/202390.jpg","390":"https://static.tvmaze.com/uploads/images/original_untouched/622/1555526.jpg","391":"https://static.tvmaze.com/uploads/images/original_untouched/24/60289.jpg","392":"https://static.tvmaze.com/uploads/images/original_untouched/163/409452.jpg","393":"https://static.tvmaze.com/uploads/images/original_untouched/629/1574642.jpg","394":"https://static.tvmaze.com/uploads/images/original_untouched/631/1577677.jpg","395":"https://static.tvmaze.com/uploads/images/original_untouched/621/1554643.jpg","396":"https://static.tvmaze.com/uploads/images/original_untouched/632/1580985.jpg","397":"https://static.tvmaze.com/uploads/images/original_untouched/473/1184173.jpg","398":"https://static.tvmaze.com/uploads/images/original_untouched/331/828786.jpg","400":"https://static.tvmaze.com/uploads/images/original_untouched/18/45415.jpg","401":"https://static.tvmaze.com/uploads/images/original_untouched/277/694009.jpg","402":"https://static.tvmaze.com/uploads/images/original_untouched/189/473908.jpg","403":"https://static.tvmaze.com/uploads/images/original_untouched/249/623354.jpg","404":"https://static.tvmaze.com/uploads/images/original_untouched/483/1209495.jpg","405":"https://static.tvmaze.com/uploads/images/original_untouched/621/1552657.jpg","406":"https://static.tvmaze.com/uploads/images/original_untouched/235/589616.jpg","407":"https://static.tvmaze.com/uploads/images/original_untouched/540/1350132.jpg","409":"https://static.tvmaze.com/uploads/images/original_untouched/239/599956.jpg","410":"https://static.tvmaze.com/uploads/images/original_untouched/498/1246083.jpg","411":"https://static.tvmaze.com/uploads/images/original_untouched/354/885283.jpg","412":"https://static.tvmaze.com/uploads/images/original_untouched/75/188991.jpg","413":"https://static.tvmaze.com/uploads/images/original_untouched/6/16957.jpg","414":"https://static.tvmaze.com/uploads/images/original_untouched/1/3655.jpg","415":"https://static.tvmaze.com/uploads/images/original_untouched/146/366911.jpg","416":"https://static.tvmaze.com/uploads/images/original_untouched/498/1245275.jpg","417":"https://static.tvmaze.com/uploads/images/original_untouched/0/2330.jpg","418":"https://static.tvmaze.com/uploads/images/original_untouched/4/11284.jpg","419":"https://static.tvmaze.com/uploads/images/original_untouched/80/201679.jpg","420":"https://static.tvmaze.com/uploads/images/original_untouched/42/105696.jpg","421":"https://static.tvmaze.com/uploads/images/original_untouched/444/1111650.jpg","0":"https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1":"https://upload.wikimedia.org/wikipedia/en/6/64/The_Square_%282017_film%29_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","2":"https://upload.wikimedia.org/wikipedia/en/7/78/Toni_Erdmann.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","3":"https://upload.wikimedia.org/wikipedia/en/6/6a/Synecdoche%2C_New_York_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","4":"https://upload.wikimedia.org/wikipedia/en/d/d4/Nightcrawlerfilm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","5":"https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","10":"https://upload.wikimedia.org/wikipedia/en/c/ca/The_Act_of_Killing_%282012_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","11":"https://upload.wikimedia.org/wikipedia/en/5/54/Man_on_wire_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","12":"https://upload.wikimedia.org/wikipedia/en/6/69/The_Thin_Blue_Line_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","13":"https://upload.wikimedia.org/wikipedia/en/5/5e/HyperNormalisation.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","35":"https://upload.wikimedia.org/wikipedia/en/2/2b/Volver_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","39":"https://upload.wikimedia.org/wikipedia/en/e/ec/Magical_Girl_%28film%29_POSTER.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","41":"https://upload.wikimedia.org/wikipedia/en/6/68/Alcarr%C3%A0s.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","45":"https://upload.wikimedia.org/wikipedia/en/a/a1/La_comunidad_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","49":"https://upload.wikimedia.org/wikipedia/en/9/9f/Viridiana_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","52":"https://upload.wikimedia.org/wikipedia/en/6/63/Y_tu_mam%C3%A1_tambi%C3%A9n_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","57":"https://upload.wikimedia.org/wikipedia/en/4/4b/Amores_Perros_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","59":"https://upload.wikimedia.org/wikipedia/en/3/3e/Biutiful_%282010_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","78":"https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","79":"https://upload.wikimedia.org/wikipedia/en/0/03/Godfather_part_ii.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","80":"https://upload.wikimedia.org/wikipedia/en/c/c2/Apocalypse_Now_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","81":"https://upload.wikimedia.org/wikipedia/en/3/33/Taxi_Driver_%281976_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","82":"https://upload.wikimedia.org/wikipedia/en/5/5f/Raging_Bull_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","83":"https://upload.wikimedia.org/wikipedia/en/7/7b/Goodfellas.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","84":"https://upload.wikimedia.org/wikipedia/en/1/11/2001_A_Space_Odyssey_%281968%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","85":"https://upload.wikimedia.org/wikipedia/en/7/73/A_Clockwork_Orange_%281971%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","86":"https://upload.wikimedia.org/wikipedia/en/e/ee/Barry_Lyndon_A.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","87":"https://upload.wikimedia.org/wikipedia/en/1/1d/The_Shining_%281980%29_U.K._release_poster_-_The_tide_of_terror_that_swept_America_IS_HERE.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","88":"https://upload.wikimedia.org/wikipedia/en/7/73/Eyes_Wide_Shut_%281999%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","89":"https://upload.wikimedia.org/wikipedia/en/3/38/Chinatownposter1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","90":"https://upload.wikimedia.org/wikipedia/commons/3/38/Rear_Window_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","91":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Northbynorthwest1.jpg/960px-Northbynorthwest1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","92":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg/960px-Citizen_Kane_poster%2C_1941_%28Style_B%2C_unrestored%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","93":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Some_Like_It_Hot_%281959_poster%29.png/960px-Some_Like_It_Hot_%281959_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","94":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/The_Apartment_%281960_poster%29.jpg/960px-The_Apartment_%281960_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","95":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/12_Angry_Men_%281957_film_poster%29.jpg/960px-12_Angry_Men_%281957_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","96":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/To_Kill_a_Mockingbird_%281963_US_theatrical_poster%29.jpg/960px-To_Kill_a_Mockingbird_%281963_US_theatrical_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","97":"https://upload.wikimedia.org/wikipedia/en/a/a2/Once_upon_a_Time_in_the_West.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","98":"https://upload.wikimedia.org/wikipedia/en/4/45/Good_the_bad_and_the_ugly_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","99":"https://upload.wikimedia.org/wikipedia/en/9/9f/Blade_Runner_%281982_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","100":"https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","101":"https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","102":"https://upload.wikimedia.org/wikipedia/en/c/ca/Die_Hard_%281988_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","103":"https://upload.wikimedia.org/wikipedia/en/6/6c/Heatposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","105":"https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","106":"https://upload.wikimedia.org/wikipedia/en/d/db/The_Matrix.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","107":"https://upload.wikimedia.org/wikipedia/en/c/c7/Memento_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","108":"https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","109":"https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","110":"https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","111":"https://upload.wikimedia.org/wikipedia/en/0/01/Reservoir_Dogs.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","112":"https://upload.wikimedia.org/wikipedia/en/8/89/Jackie_Brown_%281997%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","114":"https://upload.wikimedia.org/wikipedia/en/c/c3/Inglourious_Basterds_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","115":"https://upload.wikimedia.org/wikipedia/en/a/a6/Once_Upon_a_Time_in_Hollywood_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","116":"https://upload.wikimedia.org/wikipedia/en/8/8b/No_Country_for_Old_Men_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","117":"https://upload.wikimedia.org/wikipedia/en/3/33/Fargo_%281996_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","118":"https://upload.wikimedia.org/wikipedia/en/3/35/Biglebowskiposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","119":"https://upload.wikimedia.org/wikipedia/en/1/1b/BartonFink.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","120":"https://upload.wikimedia.org/wikipedia/en/7/75/A_Serious_Man_%282009%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","121":"https://upload.wikimedia.org/wikipedia/en/d/df/Inside_Llewyn_Davis_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","122":"https://upload.wikimedia.org/wikipedia/en/d/da/There_Will_Be_Blood_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","123":"https://upload.wikimedia.org/wikipedia/en/d/dc/Boogie_Nights_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","124":"https://upload.wikimedia.org/wikipedia/en/1/1e/Phantom_Thread.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","125":"https://upload.wikimedia.org/wikipedia/en/6/60/Punch-Drunk_Love_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","126":"https://upload.wikimedia.org/wikipedia/en/f/fd/Blue_Velvet_%281986%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","127":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Eraserhead_-_Filmex_%2777_poster.jpg/960px-Eraserhead_-_Filmex_%2777_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","128":"https://upload.wikimedia.org/wikipedia/en/4/45/In_the_Mood_for_Love_movie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","129":"https://upload.wikimedia.org/wikipedia/en/c/c0/Chungking_Express.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","130":"https://upload.wikimedia.org/wikipedia/en/0/04/Fallen-Angels-Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","131":"https://upload.wikimedia.org/wikipedia/en/6/67/Oldboykoreanposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","132":"https://upload.wikimedia.org/wikipedia/en/0/01/Salinui-chueok-south-korean-movie-poster-md.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","133":"https://upload.wikimedia.org/wikipedia/en/a/a2/The_Handmaiden_film.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","134":"https://upload.wikimedia.org/wikipedia/en/8/82/Decision_to_Leave_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","135":"https://upload.wikimedia.org/wikipedia/en/f/fe/Poetry_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","136":"https://upload.wikimedia.org/wikipedia/en/4/4c/Secret_Sunshine.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","137":"https://upload.wikimedia.org/wikipedia/en/b/be/Still_Walking_%28film%29_POSTER.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","138":"https://upload.wikimedia.org/wikipedia/en/3/3d/Drive_My_Car_movie_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","139":"https://upload.wikimedia.org/wikipedia/en/c/c9/Perfect_Days_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","140":"https://upload.wikimedia.org/wikipedia/en/c/c8/Seven_Samurai_Poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","141":"https://upload.wikimedia.org/wikipedia/commons/6/61/Rashomon_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","142":"https://upload.wikimedia.org/wikipedia/en/3/3a/Ikiru_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","143":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Tokyo_monogatari_poster.jpg/960px-Tokyo_monogatari_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","144":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Chish%C5%AB_Ry%C5%AB%2C_Setsuko_Hara_and_Yumeji_Tsukioka_in_Late_Spring%2C_1949.jpg/960px-Chish%C5%AB_Ry%C5%AB%2C_Setsuko_Hara_and_Yumeji_Tsukioka_in_Late_Spring%2C_1949.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","145":"https://upload.wikimedia.org/wikipedia/en/1/11/Woman_in_the_Dunes_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","146":"https://upload.wikimedia.org/wikipedia/en/5/50/Kagemusha_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","147":"https://upload.wikimedia.org/wikipedia/en/8/8c/Princess_Mononoke_Japanese_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","148":"https://upload.wikimedia.org/wikipedia/en/0/02/My_Neighbor_Totoro_-_Tonari_no_Totoro_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","149":"https://upload.wikimedia.org/wikipedia/en/a/a5/Grave_of_the_Fireflies_Japanese_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","150":"https://upload.wikimedia.org/wikipedia/en/c/ca/Ghostintheshellposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","151":"https://upload.wikimedia.org/wikipedia/en/2/2a/Perfectblueposter.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","152":"https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","153":"https://upload.wikimedia.org/wikipedia/en/6/66/Weathering_with_You_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","154":"https://upload.wikimedia.org/wikipedia/en/a/a3/Kaze_Tachinu_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","155":"https://upload.wikimedia.org/wikipedia/en/f/f9/Quatre_coups2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","156":"https://upload.wikimedia.org/wikipedia/en/2/28/LeSamourai.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","157":"https://upload.wikimedia.org/wikipedia/en/8/80/Rifififrenchposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","158":"https://upload.wikimedia.org/wikipedia/en/0/08/ARMY_OF_SHADOWS_1SH.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","159":"https://upload.wikimedia.org/wikipedia/en/f/f4/SalairedelapeurR350.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","161":"https://upload.wikimedia.org/wikipedia/en/c/c8/Playtimeoriginalposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","162":"https://upload.wikimedia.org/wikipedia/en/c/cc/Mononcle_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","163":"https://upload.wikimedia.org/wikipedia/en/d/d3/Discreet-charm-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","164":"https://upload.wikimedia.org/wikipedia/en/e/e6/Belle_de_jour_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","166":"https://upload.wikimedia.org/wikipedia/en/9/93/The_Intouchables.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","167":"https://upload.wikimedia.org/wikipedia/en/0/01/La_Haine_%281995_movie_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","168":"https://upload.wikimedia.org/wikipedia/en/c/cb/Portrait_of_a_Lady_on_Fire.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","169":"https://upload.wikimedia.org/wikipedia/en/0/01/Titane_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","170":"https://upload.wikimedia.org/wikipedia/en/3/39/Enter-the-void-poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","171":"https://upload.wikimedia.org/wikipedia/en/4/40/City_of_lost_children_french_movie_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","172":"https://upload.wikimedia.org/wikipedia/en/0/04/Delicatessen2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","174":"https://upload.wikimedia.org/wikipedia/en/8/88/The_Piano_Teacher_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","175":"https://upload.wikimedia.org/wikipedia/en/3/3e/La_Vie_d%27Ad%C3%A8le_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","176":"https://upload.wikimedia.org/wikipedia/en/9/95/Amour-poster-french.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","177":"https://upload.wikimedia.org/wikipedia/en/4/46/8Mezzo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","178":"https://upload.wikimedia.org/wikipedia/en/c/c1/La_Dolce_Vita_%281960_film%29_coverart.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","179":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/La_strada_ddr_poster.webp/960px-La_strada_ddr_poster.webp?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","180":"https://upload.wikimedia.org/wikipedia/en/0/02/Nights_of_Cabiria_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","181":"https://upload.wikimedia.org/wikipedia/en/2/20/Ladri3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","182":"https://upload.wikimedia.org/wikipedia/en/6/69/UmbertoD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","183":"https://upload.wikimedia.org/wikipedia/en/2/28/OLeopardo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","184":"https://upload.wikimedia.org/wikipedia/en/2/29/Investigation_of_a_Citizen_Above_Suspicion_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","185":"https://upload.wikimedia.org/wikipedia/en/7/78/The_Conformist_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","186":"https://upload.wikimedia.org/wikipedia/en/c/cd/SuspiriaItaly.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","187":"https://upload.wikimedia.org/wikipedia/en/0/03/Profondo_Rosso_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","188":"https://upload.wikimedia.org/wikipedia/en/1/19/The_Great_Beauty_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","189":"https://upload.wikimedia.org/wikipedia/en/7/7c/Vitaebella.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","190":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Il_Divo_2012.jpg/960px-Il_Divo_2012.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","191":"https://upload.wikimedia.org/wikipedia/en/a/af/Una_giornata_particolare%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","192":"https://thumb.wikimedia.org/wikipedia/en/thumb/9/90/Nosferatu_poster_%28Albin_Grau%2C_1922%29_1.jpg/960px-Nosferatu_poster_%28Albin_Grau%2C_1922%29_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","193":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Das_Cabinet_des_Dr._Caligari.JPG/960px-Das_Cabinet_des_Dr._Caligari.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","194":"https://upload.wikimedia.org/wikipedia/en/7/74/Wingsofdesireposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","195":"https://upload.wikimedia.org/wikipedia/en/d/db/Paris%2C_Texas_%281984_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","196":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Aguirre%2C_The_Wrath_of_God_%28New_Yorker_Films%2C_1977%29.jpg/960px-Aguirre%2C_The_Wrath_of_God_%28New_Yorker_Films%2C_1977%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","197":"https://upload.wikimedia.org/wikipedia/en/a/ae/Fitzcarraldo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","198":"https://upload.wikimedia.org/wikipedia/en/9/9f/Leben_der_anderen.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","199":"https://upload.wikimedia.org/wikipedia/en/6/63/Good_Bye_Lenin.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","200":"https://upload.wikimedia.org/wikipedia/en/f/f5/Lola_Rennt_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","201":"https://upload.wikimedia.org/wikipedia/en/d/d6/White_ribbon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","202":"https://upload.wikimedia.org/wikipedia/en/e/ea/Another_Round_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","204":"https://upload.wikimedia.org/wikipedia/en/6/69/Seventhsealposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","205":"https://upload.wikimedia.org/wikipedia/en/d/dc/Scenes_from_a_Marriage_DVD_cover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","206":"https://upload.wikimedia.org/wikipedia/en/f/f7/Criesandwhispers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","207":"https://upload.wikimedia.org/wikipedia/en/3/34/Autumnsonataposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","208":"https://upload.wikimedia.org/wikipedia/en/4/4d/Letyat_Zhuravli.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","209":"https://upload.wikimedia.org/wikipedia/en/d/dd/Son_of_Saul_%28Saul_fia%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","210":"https://upload.wikimedia.org/wikipedia/en/6/66/The_Turin_Horse_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","211":"https://upload.wikimedia.org/wikipedia/en/0/06/Werckmeister_Harmonies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","212":"https://upload.wikimedia.org/wikipedia/en/2/20/LongGoodFridayPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","213":"https://upload.wikimedia.org/wikipedia/en/9/90/Sexy_beast_ver1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","214":"https://upload.wikimedia.org/wikipedia/en/7/71/Trainspotting_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","215":"https://upload.wikimedia.org/wikipedia/en/8/88/Shallow_Grave_1994_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","216":"https://upload.wikimedia.org/wikipedia/en/e/e4/28_days_later.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","217":"https://thumb.wikimedia.org/wikipedia/en/thumb/c/c9/HotFuzzUKposter.jpg/330px-HotFuzzUKposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","218":"https://upload.wikimedia.org/wikipedia/en/8/8d/Shaun_of_the_Dead_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","219":"https://upload.wikimedia.org/wikipedia/en/9/9d/The_Lobster_%282015%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","220":"https://upload.wikimedia.org/wikipedia/en/7/78/Kill-list-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","221":"https://upload.wikimedia.org/wikipedia/en/9/91/A_Field_in_England_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","222":"https://upload.wikimedia.org/wikipedia/en/b/b2/The_Florida_Project.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","223":"https://upload.wikimedia.org/wikipedia/en/6/69/Frances_Ha_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","224":"https://upload.wikimedia.org/wikipedia/en/5/55/MarriageStoryPoster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","225":"https://upload.wikimedia.org/wikipedia/en/a/ab/La_La_Land_%28film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","226":"https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","227":"https://upload.wikimedia.org/wikipedia/en/4/47/Midsommar_%282019_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","228":"https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","229":"https://upload.wikimedia.org/wikipedia/en/a/a7/Uncut_Gems_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","230":"https://upload.wikimedia.org/wikipedia/en/4/4b/Good_Time_%28film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","231":"https://upload.wikimedia.org/wikipedia/en/c/c9/CallMeByYourName2017.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","232":"https://upload.wikimedia.org/wikipedia/en/1/11/Aftersun.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","233":"https://upload.wikimedia.org/wikipedia/en/2/24/The_Zone_of_Interest_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","234":"https://upload.wikimedia.org/wikipedia/en/8/88/Anatomy_of_a_Fall_%282023%29_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","235":"https://upload.wikimedia.org/wikipedia/en/b/b4/Snowpiercer_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","236":"https://upload.wikimedia.org/wikipedia/en/f/f6/Okja.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","237":"https://upload.wikimedia.org/wikipedia/en/f/fc/Children_of_men_ver4.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","238":"https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","239":"https://upload.wikimedia.org/wikipedia/en/4/48/Lord_Rings_Return_King.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","240":"https://upload.wikimedia.org/wikipedia/en/1/18/Harry_Potter_and_the_Prisoner_of_Azkaban_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","241":"https://upload.wikimedia.org/wikipedia/en/8/8c/The_Social_Network_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","242":"https://upload.wikimedia.org/wikipedia/en/2/2e/Moneyball_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","243":"https://upload.wikimedia.org/wikipedia/en/9/92/All_the_president%27s_men.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","244":"https://upload.wikimedia.org/wikipedia/en/a/a8/Michael_clayton.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","245":"https://upload.wikimedia.org/wikipedia/en/6/62/Margin_Call.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","246":"https://upload.wikimedia.org/wikipedia/en/1/16/The_Big_Short_%282015_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","247":"https://upload.wikimedia.org/wikipedia/en/6/65/Glengarrymovie.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","248":"https://upload.wikimedia.org/wikipedia/en/5/59/Broadcast_News.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","249":"https://upload.wikimedia.org/wikipedia/en/5/55/Being_John_Malkovich_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","250":"https://upload.wikimedia.org/wikipedia/en/a/a4/Eternal_Sunshine_of_the_Spotless_Mind.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","251":"https://upload.wikimedia.org/wikipedia/en/c/cd/Trumanshow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","252":"https://upload.wikimedia.org/wikipedia/en/0/05/Gone_Girl_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","253":"https://upload.wikimedia.org/wikipedia/en/4/4b/Sicario_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","254":"https://upload.wikimedia.org/wikipedia/en/b/b0/Nocturnal_Animals_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","255":"https://upload.wikimedia.org/wikipedia/en/0/0c/American_Psycho.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","256":"https://upload.wikimedia.org/wikipedia/en/d/db/Donnie_Darko_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","257":"https://upload.wikimedia.org/wikipedia/en/9/92/Requiem_for_a_dream.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","258":"https://upload.wikimedia.org/wikipedia/en/a/a6/Boyhood_%282014%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","259":"https://upload.wikimedia.org/wikipedia/en/d/da/Before_Sunrise_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","260":"https://upload.wikimedia.org/wikipedia/en/d/d1/Before_Sunset_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","261":"https://upload.wikimedia.org/wikipedia/en/a/ad/Before_Midnight_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","262":"https://upload.wikimedia.org/wikipedia/en/4/4c/Lost_in_Translation_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","263":"https://upload.wikimedia.org/wikipedia/en/4/4f/Moonrise_Kingdom_FilmPoster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","264":"https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","265":"https://upload.wikimedia.org/wikipedia/en/3/3b/The_Tenenbaums.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","266":"https://upload.wikimedia.org/wikipedia/en/7/78/Asteroidcity.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","267":"https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","268":"https://upload.wikimedia.org/wikipedia/en/2/29/Finding_Nemo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","269":"https://upload.wikimedia.org/wikipedia/en/2/27/The_Incredibles_%282004_animated_feature_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","270":"https://upload.wikimedia.org/wikipedia/en/0/0a/Inside_Out_%282015_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","271":"https://upload.wikimedia.org/wikipedia/en/7/7b/Shrek_%282001_animated_feature_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","272":"https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","273":"https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","274":"https://upload.wikimedia.org/wikipedia/en/9/9f/Waltz_with_Bashir_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","275":"https://upload.wikimedia.org/wikipedia/en/9/9e/Triplets_of_Belleville-Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","276":"https://upload.wikimedia.org/wikipedia/en/d/d7/Elite_Squad.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","277":"https://upload.wikimedia.org/wikipedia/en/9/92/Bacurau_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","278":"https://upload.wikimedia.org/wikipedia/en/4/41/A_Separation_%282011_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","279":"https://upload.wikimedia.org/wikipedia/en/a/aa/About_elly_xlg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","280":"https://upload.wikimedia.org/wikipedia/en/f/fc/Tasteofcherryposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","281":"https://upload.wikimedia.org/wikipedia/en/8/84/The_Wind_Will_Carry_Us_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","282":"https://upload.wikimedia.org/wikipedia/en/7/70/Theeb_Film_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","283":"https://upload.wikimedia.org/wikipedia/en/f/f4/Wadjda_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","284":"https://upload.wikimedia.org/wikipedia/en/f/fa/Paradisenowfilm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","285":"https://upload.wikimedia.org/wikipedia/en/a/a0/Incendies.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","286":"https://upload.wikimedia.org/wikipedia/en/d/d5/Mommy-by-xavier-dolan-cannes-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","287":"https://upload.wikimedia.org/wikipedia/en/d/de/Laurence_anyways.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","288":"https://upload.wikimedia.org/wikipedia/en/d/d8/CrazyFilm.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","289":"https://upload.wikimedia.org/wikipedia/en/4/41/4months3weeks%262days_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","290":"https://upload.wikimedia.org/wikipedia/en/f/f8/PosterLazarescu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","291":"https://upload.wikimedia.org/wikipedia/en/7/76/Sieranevada.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","292":"https://upload.wikimedia.org/wikipedia/en/e/ef/Tokyo_Godfathers_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","293":"https://upload.wikimedia.org/wikipedia/en/e/ee/Sennenyoyu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","294":"https://upload.wikimedia.org/wikipedia/en/9/9c/%C5%8Ckami_Kodomo_no_Ame_to_Yuki_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","295":"https://upload.wikimedia.org/wikipedia/en/6/68/The_Tale_of_the_Princess_Kaguya_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","296":"https://upload.wikimedia.org/wikipedia/en/4/46/OYpost.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","297":"https://upload.wikimedia.org/wikipedia/en/0/07/Kiki%27s_Delivery_Service_%28Movie%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","298":"https://upload.wikimedia.org/wikipedia/en/9/93/Whisper_of_the_Heart_%28Movie_Poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","299":"https://upload.wikimedia.org/wikipedia/en/4/41/How_Do_You_Live_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","300":"https://upload.wikimedia.org/wikipedia/en/7/7f/Suzume_no_Tojimari_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","301":"https://upload.wikimedia.org/wikipedia/en/0/00/Tampopo_-_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","423":"https://upload.wikimedia.org/wikipedia/en/1/11/Chef%27s_Table.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","424":"https://upload.wikimedia.org/wikipedia/en/9/91/Ugly_Delicious.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","425":"https://upload.wikimedia.org/wikipedia/en/d/df/Somebody_feed_phil.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","426":"https://upload.wikimedia.org/wikipedia/en/a/a1/Logo_for_Anthony_Bourdain_Parts_Unknown.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","427":"https://upload.wikimedia.org/wikipedia/en/9/9c/Free_Solo.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","860":"https://upload.wikimedia.org/wikipedia/en/e/e5/Grizzly_man_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","861":"https://upload.wikimedia.org/wikipedia/en/4/4f/Hoop_dreamsposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","862":"https://upload.wikimedia.org/wikipedia/en/7/71/Fog_of_war.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","863":"https://upload.wikimedia.org/wikipedia/en/3/37/Citizenfour_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","864":"https://upload.wikimedia.org/wikipedia/en/e/e7/Bowling_for_columbine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","865":"https://upload.wikimedia.org/wikipedia/en/4/4e/Fahrenheit_911_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","866":"https://upload.wikimedia.org/wikipedia/en/0/04/Sickoposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","867":"https://upload.wikimedia.org/wikipedia/en/2/27/Social_dilemma_xlg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","868":"https://upload.wikimedia.org/wikipedia/en/4/47/Jiro_sushi_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","869":"https://upload.wikimedia.org/wikipedia/en/5/54/Searching-for-sugar-man--poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","870":"https://upload.wikimedia.org/wikipedia/en/5/57/Exit-through-the-gift-shop.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","871":"https://upload.wikimedia.org/wikipedia/en/e/eb/Capturing_the_Friedmans_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","872":"https://upload.wikimedia.org/wikipedia/en/8/83/Making_a_Murderer_titlecard.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","873":"https://upload.wikimedia.org/wikipedia/en/a/a8/Wild_Wild_Country.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","874":"https://upload.wikimedia.org/wikipedia/en/1/14/Tiger_King%2C_Murder%2C_Mayhem_and_Madness_publicity_image.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","876":"https://upload.wikimedia.org/wikipedia/en/7/7b/Three_Identical_Strangers.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","877":"https://upload.wikimedia.org/wikipedia/en/5/5f/Touching_the_Void.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","878":"https://upload.wikimedia.org/wikipedia/en/0/08/The_Dawn_Wall_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","879":"https://upload.wikimedia.org/wikipedia/en/2/21/Cartel_Land_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","880":"https://upload.wikimedia.org/wikipedia/en/7/7a/City_of_Ghosts_%282017_film%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","881":"https://upload.wikimedia.org/wikipedia/en/2/2d/Last_Men_in_Aleppo_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","882":"https://upload.wikimedia.org/wikipedia/en/e/eb/For_Sama_%282019%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","883":"https://upload.wikimedia.org/wikipedia/en/4/4b/Crip_Camp_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","884":"https://upload.wikimedia.org/wikipedia/en/3/31/I_Am_Not_Your_Negro.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","885":"https://upload.wikimedia.org/wikipedia/en/0/03/OJ_Made_in_America.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","886":"https://upload.wikimedia.org/wikipedia/en/c/ca/Sans_Soleil.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","887":"https://upload.wikimedia.org/wikipedia/commons/8/8d/Koyaanisqatsi_%281982_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","888":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Grey_Gardens_%281976_poster%29.jpg/960px-Grey_Gardens_%281976_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","889":"https://upload.wikimedia.org/wikipedia/en/0/0d/Paris-is-burning-movie-poster-md.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","890":"https://upload.wikimedia.org/wikipedia/en/7/77/The_Look_of_Silence_%282014_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","891":"https://upload.wikimedia.org/wikipedia/en/7/7d/Cameraperson_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","892":"https://upload.wikimedia.org/wikipedia/en/9/9c/Fire_of_Love_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","893":"https://upload.wikimedia.org/wikipedia/en/b/be/20_Days_in_Mariupol_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","894":"https://upload.wikimedia.org/wikipedia/en/8/8a/American_Factory_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","895":"https://upload.wikimedia.org/wikipedia/en/3/3f/Honeyland_%282019_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","896":"https://upload.wikimedia.org/wikipedia/en/d/db/Stories_We_Tell_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","897":"https://upload.wikimedia.org/wikipedia/en/0/0d/When_We_Were_Kings_DVD_Cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","898":"https://upload.wikimedia.org/wikipedia/en/d/d8/King_of_kong.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","899":"https://upload.wikimedia.org/wikipedia/en/e/e8/Anvil_ver2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","900":"https://upload.wikimedia.org/wikipedia/en/7/76/Digposter.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","901":"https://upload.wikimedia.org/wikipedia/en/4/45/Some_kind_of_minster_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","902":"https://upload.wikimedia.org/wikipedia/en/f/ff/Bvsccover.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","903":"https://upload.wikimedia.org/wikipedia/en/1/11/Ryuichi_Sakamoto_Coda_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","904":"https://upload.wikimedia.org/wikipedia/en/8/86/Montage_of_Heck_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","905":"https://upload.wikimedia.org/wikipedia/en/6/65/What_Happened%2C_Miss_Simone_logo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","906":"https://upload.wikimedia.org/wikipedia/en/9/91/TheBeatles-GetBackposter.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","907":"https://upload.wikimedia.org/wikipedia/en/a/a2/Summer_of_Soul_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","908":"https://upload.wikimedia.org/wikipedia/en/0/08/Twenty_Feet_From_Stardom_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","909":"https://upload.wikimedia.org/wikipedia/en/4/4e/Stop_making_sense_poster_original.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","910":"https://upload.wikimedia.org/wikipedia/en/5/5e/LastWaltzMoviePoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","911":"https://upload.wikimedia.org/wikipedia/en/3/35/WoodstockFilmPoster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","912":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Dont_Look_Back_-_Bob_Dylan_%281967_film_poster%29.jpg/960px-Dont_Look_Back_-_Bob_Dylan_%281967_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","913":"https://upload.wikimedia.org/wikipedia/en/3/36/Monterey_Pop_%281968_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","914":"https://upload.wikimedia.org/wikipedia/commons/f/f6/Man_with_a_movie_camera_1929_2.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","915":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Nanook_of_the_north.jpg/960px-Nanook_of_the_north.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","916":"https://upload.wikimedia.org/wikipedia/en/5/5f/Los_Angeles_Plays_Itself_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","917":"https://upload.wikimedia.org/wikipedia/en/1/12/The-emperors-naked-army-marches-on-film-poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","918":"https://upload.wikimedia.org/wikipedia/en/b/b2/The_War_Game_FilmPoster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","919":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/F_for_Fake_%281973_poster%29.jpg/960px-F_for_Fake_%281973_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","920":"https://upload.wikimedia.org/wikipedia/commons/7/75/Gates_of_Heaven_%281978_film_poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","20":"https://covers.openlibrary.org/b/id/15206099-L.jpg","22":"https://covers.openlibrary.org/b/id/14553265-L.jpg","23":"https://covers.openlibrary.org/b/id/13162186-L.jpg","24":"https://covers.openlibrary.org/b/id/15134852-L.jpg","554":"https://covers.openlibrary.org/b/id/10886020-L.jpg","555":"https://covers.openlibrary.org/b/id/15224051-L.jpg","556":"https://covers.openlibrary.org/b/id/15182511-L.jpg","558":"https://covers.openlibrary.org/b/id/15103837-L.jpg","559":"https://covers.openlibrary.org/b/id/13974849-L.jpg","560":"https://covers.openlibrary.org/b/id/12539684-L.jpg","561":"https://covers.openlibrary.org/b/id/8158622-L.jpg","562":"https://covers.openlibrary.org/b/id/14588722-L.jpg","563":"https://covers.openlibrary.org/b/id/15269114-L.jpg","564":"https://covers.openlibrary.org/b/id/9298432-L.jpg","565":"https://covers.openlibrary.org/b/id/5417276-L.jpg","566":"https://covers.openlibrary.org/b/id/15099528-L.jpg","567":"https://covers.openlibrary.org/b/id/15215334-L.jpg","568":"https://covers.openlibrary.org/b/id/15209918-L.jpg","569":"https://covers.openlibrary.org/b/id/12328887-L.jpg","570":"https://covers.openlibrary.org/b/id/12328443-L.jpg","571":"https://covers.openlibrary.org/b/id/10460272-L.jpg","572":"https://covers.openlibrary.org/b/id/4905244-L.jpg","573":"https://covers.openlibrary.org/b/id/1047306-L.jpg","574":"https://covers.openlibrary.org/b/id/14648660-L.jpg","576":"https://covers.openlibrary.org/b/id/14409008-L.jpg","578":"https://covers.openlibrary.org/b/id/13147120-L.jpg","579":"https://covers.openlibrary.org/b/id/14855586-L.jpg","580":"https://covers.openlibrary.org/b/id/15224613-L.jpg","581":"https://covers.openlibrary.org/b/id/421487-L.jpg","582":"https://covers.openlibrary.org/b/id/9802583-L.jpg","583":"https://covers.openlibrary.org/b/id/13788977-L.jpg","584":"https://covers.openlibrary.org/b/id/5416900-L.jpg","585":"https://covers.openlibrary.org/b/id/1052200-L.jpg","586":"https://covers.openlibrary.org/b/id/8070841-L.jpg","587":"https://covers.openlibrary.org/b/id/15215112-L.jpg","588":"https://covers.openlibrary.org/b/id/14410274-L.jpg","589":"https://covers.openlibrary.org/b/id/14060917-L.jpg","590":"https://covers.openlibrary.org/b/id/1048723-L.jpg","591":"https://covers.openlibrary.org/b/id/15156379-L.jpg","592":"https://covers.openlibrary.org/b/id/12133051-L.jpg","593":"https://covers.openlibrary.org/b/id/7905448-L.jpg","596":"https://covers.openlibrary.org/b/id/7901523-L.jpg","597":"https://covers.openlibrary.org/b/id/15632372-L.jpg","598":"https://covers.openlibrary.org/b/id/13622226-L.jpg","605":"https://covers.openlibrary.org/b/id/15119278-L.jpg","609":"https://covers.openlibrary.org/b/id/15770382-L.jpg","613":"https://covers.openlibrary.org/b/id/15365742-L.jpg","624":"https://covers.openlibrary.org/b/id/14813377-L.jpg","643":"https://covers.openlibrary.org/b/id/15266212-L.jpg","648":"https://covers.openlibrary.org/b/id/15248720-L.jpg","649":"https://covers.openlibrary.org/b/id/14657279-L.jpg","14":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/60/ba/0760ba0f-148c-b18f-d0ff-169ee96f3af5/634904078164.png/600x600bb.jpg","15":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b5/a6/91/b5a69171-5232-3d5b-9c15-8963802f83dd/15UMGIM15814.rgb.jpg/600x600bb.jpg","16":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/2c/55/e1/2c55e13f-15d8-1c7c-1826-c5fa55deaa8f/886447217139.jpg/600x600bb.jpg","17":"https://cdn-images.dzcdn.net/images/cover/de5b9b704cd4ec36f8bf49beb3e17ba2/1000x1000-000000-80-0-0.jpg","18":"https://is1-ssl.mzstatic.com/image/thumb/Music/7f/9f/d6/mzi.vtnaewef.jpg/600x600bb.jpg","25":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/9a/fb/87/9afb8760-0e05-2b3e-24a2-7e14cce74570/mza_14816055607064169808.jpg/600x600bb.jpg","26":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/2b/b2/4d/2bb24d28-f3bb-916f-6bf3-9e125ba5219b/mza_4476298389845914795.jpg/600x600bb.jpg","27":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/90/5b/62/905b6220-b426-6e2d-b97c-9f0a16ed31c4/mza_1372109499010593679.jpeg/600x600bb.jpg","428":"https://cdn-images.dzcdn.net/images/cover/e635a8510c1a74bc089b3566ebbb9cb8/1000x1000-000000-80-0-0.jpg","429":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/aa/e0/ab/aae0ab6a-d906-a189-81bf-70b56aa43f7a/886445635843.jpg/600x600bb.jpg","430":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3e/17/ec/3e17ec6d-f980-c64f-19e0-a6fd8bbf0c10/886445635850.jpg/600x600bb.jpg","431":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/48/53/43/485343e3-dd6a-0034-faec-f4b6403f8108/13UMGIM63890.rgb.jpg/600x600bb.jpg","432":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/6f/79/8d/6f798d84-7475-8525-fc91-f7b51b2b5a9b/00602567725428.rgb.jpg/600x600bb.jpg","433":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/f8/ff/c0/f8ffc056-55b4-2033-657d-32492d1eea25/827969239926.jpg/600x600bb.jpg","434":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/34/6e/4d/346e4d1c-c9ef-cf7f-96d9-aad97286febb/074643323529.jpg/600x600bb.jpg","435":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/76/36/2d/76362d74-cb7a-8ef9-104e-cde1d858e9a9/20UMGIM95279.rgb.jpg/600x600bb.jpg","436":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ff/c2/5f/ffc25f04-cb3b-b56e-dd28-8b77ae63e613/00602537070824.rgb.jpg/600x600bb.jpg","437":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d1/f4/bb/d1f4bbe5-bac3-2cdb-eebb-bb30b0fbde4e/19UMGIM40715.rgb.jpg/600x600bb.jpg","438":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/e5/24/aa/e524aacd-467b-66f3-8931-0fcd6750a4b9/08UMGIM07914.rgb.jpg/600x600bb.jpg","439":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4e/2f/8b/4e2f8b1f-7e14-1ce4-1c76-4683b1b9173d/603497847549.jpg/600x600bb.jpg","440":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9b/e1/63/9be1630c-486d-760c-76cf-04282174700a/074646577424.jpg/600x600bb.jpg","441":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/4a/6c/db/4a6cdbee-444e-9416-93da-c448f5ad5ea1/696998655621.jpg/600x600bb.jpg","442":"https://cdn-images.dzcdn.net/images/cover/e436ce479d7467ae27249a070eaef556/1000x1000-000000-80-0-0.jpg","443":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4f/e5/f5/4fe5f511-462e-e87b-0711-d4e42809fb17/dj.goshfswo.jpg/600x600bb.jpg","444":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/cb/85/94/cb85949f-5a43-58d5-c866-d9d0292354bd/06UMGIM01616.rgb.jpg/600x600bb.jpg","445":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/88/91/1b/88911b7b-a63f-4624-3fb1-2976b628c59a/603497886340.jpg/600x600bb.jpg","446":"https://cdn-images.dzcdn.net/images/cover/1cdbd3590068542284f9da5d2617e25b/1000x1000-000000-80-0-0.jpg","447":"https://is1-ssl.mzstatic.com/image/thumb/Music1/v4/9e/ce/30/9ece309d-9561-0dbd-6ac5-8de383283f43/886445222494.jpg/600x600bb.jpg","448":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/99/98/27/99982707-07ed-cf56-7bc7-bc18f7443574/13UAAIM08287.rgb.jpg/600x600bb.jpg","449":"https://cdn-images.dzcdn.net/images/cover/9ae37786add946c264df1a50345fc1ff/1000x1000-000000-80-0-0.jpg","450":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/31/ee/d131eec4-614c-d661-b580-3dc32b8547e8/603497896622.jpg/600x600bb.jpg","451":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/93/cb/20/93cb201b-154b-7b74-a10b-48fbef9b3281/888880348937.jpg/600x600bb.jpg","452":"https://cdn-images.dzcdn.net/images/cover/4c16500d0180986bbca4d5a5769d8113/1000x1000-000000-80-0-0.jpg","453":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/13/90/c0/1390c072-4249-3739-7b3d-fd73ee4a5698/825646562831.jpg/600x600bb.jpg","454":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1a/e8/70/1ae870c3-b402-096b-c4c4-8022af5a2ed9/745099189662.jpg/600x600bb.jpg","455":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b6/df/31/b6df310e-6ba1-bac5-8929-68e48bf56033/825646642854.jpg/600x600bb.jpg","456":"https://cdn-images.dzcdn.net/images/cover/8f9e1252bb3ee900f342a2c83a378922/1000x1000-000000-80-0-0.jpg","457":"https://cdn-images.dzcdn.net/images/cover/b8cb3222d8668ed4ed2d3172fb341a3a/1000x1000-000000-80-0-0.jpg","458":"https://cdn-images.dzcdn.net/images/cover/4d0dfaf6d522f5323aebcc85903d92ac/1000x1000-000000-80-0-0.jpg","459":"https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/bd/8e/13/bd8e1358-b367-a689-cb84-cebd0b067dc4/634904078263.png/600x600bb.jpg","460":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/dd/50/c7/dd50c790-99ac-d3d0-5ab8-e3891fb8fd52/634904032463.png/600x600bb.jpg","461":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/b7/f2/5d/b7f25d91-4320-47c8-146a-6f84d5bc7e78/cover.jpg/600x600bb.jpg","462":"https://cdn-images.dzcdn.net/images/cover/be62b1479e0baf17d8f9beca911ee8cd/1000x1000-000000-80-0-0.jpg","463":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/a1/d0/8b/a1d08b04-058e-c82a-06b2-2b722ee50574/mzi.ufdnaayh.jpg/600x600bb.jpg","464":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f7/34/fd/f734fd6c-aeca-8052-825c-706d1c665a8b/190296941856.jpg/600x600bb.jpg","465":"https://cdn-images.dzcdn.net/images/cover/d69633743530f65bae8dca2a3db93de2/1000x1000-000000-80-0-0.jpg","466":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/32/d6/28/32d62861-0e24-2111-d3ed-3b54f23083d5/081227607265.jpg/600x600bb.jpg","467":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e5/f7/c0/e5f7c07d-2182-e732-8ad6-be03814fe93c/13UABIM04453.rgb.jpg/600x600bb.jpg","468":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/da/46/8a/da468ae4-2956-89d5-de70-0fce8dcfd572/00731452408921.rgb.jpg/600x600bb.jpg","469":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/5f/b3/e0/5fb3e08d-c2cd-3da4-6ad7-c5dc61803683/cover.jpg/600x600bb.jpg","470":"https://is1-ssl.mzstatic.com/image/thumb/Music/bc/20/6b/mzi.nhqretkn.jpg/600x600bb.jpg","471":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d5/7f/6e/d57f6e8e-068c-ef83-2a62-663e47d3f002/Syro_digital_packshot_RGB_1400.jpg/600x600bb.jpg","472":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/a4/fe/b1/a4feb15b-126f-ce68-c6a0-a525005eb8e8/13UABIM29259.rgb.jpg/600x600bb.jpg","473":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/91/d8/47/91d847ac-8e39-85b0-36a6-ab3b8db46803/190295990268.jpg/600x600bb.jpg","474":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/5f/fa/56/5ffa56c2-ea1f-7a17-6bad-192ff9b6476d/825646124206.jpg/600x600bb.jpg","475":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2c/3e/c9/2c3ec991-0f6e-bec3-7eff-750f50c5b3a6/cover.jpg/600x600bb.jpg","476":"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/00/17/f2/0017f24f-e580-b77a-71a8-1bc7b75881bf/603497822065.jpg/600x600bb.jpg","477":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/a9/52/38/a95238ab-10f9-e407-4bc8-755148d32d65/886448874546.jpg/600x600bb.jpg","478":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0c/fe/a3/0cfea324-57c1-d530-5248-9bb591bbd7bf/074643574525.jpg/600x600bb.jpg","479":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/cf/3f/09/cf3f0994-980d-d8ed-088d-ae89af256b73/15UMGIM24224.rgb.jpg/600x600bb.jpg","480":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/9a/50/a1/9a50a1d8-01c2-2504-8d99-3f2fc7e5c2ff/12UMGIM52988.rgb.jpg/600x600bb.jpg","481":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/ab/16/ef/ab16efe9-e7f1-66ec-021c-5592a23f0f9e/17UMGIM88793.rgb.jpg/600x600bb.jpg","482":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/74/da/d174dacf-5782-dfe2-19f7-ce037dcd0237/00602527584935.rgb.jpg/600x600bb.jpg","483":"https://is1-ssl.mzstatic.com/image/thumb/Music118/v4/15/05/09/15050911-a2f1-9ebc-0d16-6e8faad1cf80/00602567924326.rgb.jpg/600x600bb.jpg","484":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/09/6b/55/096b55c4-ee8f-23bd-df8f-0ca0821f3028/886446727189.jpg/600x600bb.jpg","485":"https://is1-ssl.mzstatic.com/image/thumb/Music/6e/66/b8/mzi.pgsdlzar.jpg/600x600bb.jpg","486":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/b9/eb/cc/b9ebccbc-5ba4-2cdb-5332-b065739abd9a/886444567619.jpg/600x600bb.jpg","487":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/8c/20/1f/8c201f03-7617-2d8b-3d8d-e0ba2d55041b/196872123784.jpg/600x600bb.jpg","488":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0e/48/dd/0e48dd9a-07c9-46de-a838-b4ddb4e508a7/886448814191.jpg/600x600bb.jpg","489":"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/ea/ac/03/eaac03e5-8e9d-847e-d5b9-af7dee6a970b/00606949063221.rgb.jpg/600x600bb.jpg","667":"https://covers.openlibrary.org/b/id/14047885-L.jpg","674":"https://covers.openlibrary.org/b/id/13278754-L.jpg","675":"https://covers.openlibrary.org/b/id/7740257-L.jpg","676":"https://covers.openlibrary.org/b/id/8080452-L.jpg","683":"https://covers.openlibrary.org/b/id/13719077-L.jpg","684":"https://covers.openlibrary.org/b/id/14858191-L.jpg","685":"https://covers.openlibrary.org/b/id/15147880-L.jpg","686":"https://covers.openlibrary.org/b/id/13145673-L.jpg","687":"https://covers.openlibrary.org/b/id/13123316-L.jpg","689":"https://covers.openlibrary.org/b/id/14861243-L.jpg","691":"https://covers.openlibrary.org/b/id/12632643-L.jpg","692":"https://covers.openlibrary.org/b/id/14233253-L.jpg","693":"https://covers.openlibrary.org/b/id/5355634-L.jpg","694":"https://covers.openlibrary.org/b/id/13557701-L.jpg","695":"https://covers.openlibrary.org/b/id/5416224-L.jpg","696":"https://covers.openlibrary.org/b/id/9541140-L.jpg","697":"https://covers.openlibrary.org/b/id/15133153-L.jpg","698":"https://covers.openlibrary.org/b/id/14092100-L.jpg","699":"https://covers.openlibrary.org/b/id/12325041-L.jpg","700":"https://covers.openlibrary.org/b/id/13987466-L.jpg","701":"https://covers.openlibrary.org/b/id/10484267-L.jpg","702":"https://covers.openlibrary.org/b/id/13987438-L.jpg","703":"https://covers.openlibrary.org/b/id/13987436-L.jpg","704":"https://covers.openlibrary.org/b/id/14092098-L.jpg","705":"https://covers.openlibrary.org/b/id/7365989-L.jpg","706":"https://covers.openlibrary.org/b/id/14092103-L.jpg","707":"https://covers.openlibrary.org/b/id/8185464-L.jpg","708":"https://covers.openlibrary.org/b/id/8128892-L.jpg","709":"https://covers.openlibrary.org/b/id/14060816-L.jpg","710":"https://covers.openlibrary.org/b/id/13183045-L.jpg","711":"https://covers.openlibrary.org/b/id/13490995-L.jpg","712":"https://covers.openlibrary.org/b/id/15263779-L.jpg","714":"https://covers.openlibrary.org/b/id/8756738-L.jpg","715":"https://covers.openlibrary.org/b/id/1052480-L.jpg","716":"https://covers.openlibrary.org/b/id/14997402-L.jpg","717":"https://covers.openlibrary.org/b/id/2270959-L.jpg","718":"https://covers.openlibrary.org/b/id/1052475-L.jpg","719":"https://covers.openlibrary.org/b/id/3347342-L.jpg","720":"https://covers.openlibrary.org/b/id/7386202-L.jpg","722":"https://covers.openlibrary.org/b/id/15714080-L.jpg","727":"https://covers.openlibrary.org/b/id/15269221-L.jpg","729":"https://covers.openlibrary.org/b/id/6368401-L.jpg","731":"https://covers.openlibrary.org/b/id/15131592-L.jpg","734":"https://covers.openlibrary.org/b/id/12216503-L.jpg","767":"https://covers.openlibrary.org/b/id/15255912-L.jpg","768":"https://covers.openlibrary.org/b/id/15264924-L.jpg","769":"https://covers.openlibrary.org/b/id/5549184-L.jpg","774":"https://covers.openlibrary.org/b/id/15263540-L.jpg","775":"https://covers.openlibrary.org/b/id/9145219-L.jpg","777":"https://covers.openlibrary.org/b/id/7261456-L.jpg","778":"https://covers.openlibrary.org/b/id/13971425-L.jpg","780":"https://covers.openlibrary.org/b/id/7401914-L.jpg","781":"https://covers.openlibrary.org/b/id/14286487-L.jpg","786":"https://covers.openlibrary.org/b/id/8535724-L.jpg","789":"https://covers.openlibrary.org/b/id/14216844-L.jpg","790":"https://covers.openlibrary.org/b/id/12997459-L.jpg","791":"https://covers.openlibrary.org/b/id/15138954-L.jpg","792":"https://covers.openlibrary.org/b/id/8217731-L.jpg","794":"https://covers.openlibrary.org/b/id/8088582-L.jpg","795":"https://covers.openlibrary.org/b/id/7996566-L.jpg","801":"https://covers.openlibrary.org/b/id/14301233-L.jpg","806":"https://covers.openlibrary.org/b/id/13924113-L.jpg","809":"https://covers.openlibrary.org/b/id/13681596-L.jpg","815":"https://covers.openlibrary.org/b/id/4902078-L.jpg","817":"https://covers.openlibrary.org/b/id/1055654-L.jpg","822":"https://covers.openlibrary.org/b/id/8617094-L.jpg","823":"https://covers.openlibrary.org/b/id/14121828-L.jpg","824":"https://covers.openlibrary.org/b/id/8000372-L.jpg","825":"https://covers.openlibrary.org/b/id/15444524-L.jpg","829":"https://covers.openlibrary.org/b/id/8281903-L.jpg","831":"https://covers.openlibrary.org/b/id/7398110-L.jpg","836":"https://covers.openlibrary.org/b/id/7284090-L.jpg","838":"https://covers.openlibrary.org/b/id/3346217-L.jpg","843":"https://covers.openlibrary.org/b/id/15231892-L.jpg","845":"https://covers.openlibrary.org/b/id/6955494-L.jpg","846":"https://covers.openlibrary.org/b/id/15270376-L.jpg","847":"https://covers.openlibrary.org/b/id/13215791-L.jpg","848":"https://covers.openlibrary.org/b/id/13943534-L.jpg","852":"https://covers.openlibrary.org/b/id/4909427-L.jpg","853":"https://covers.openlibrary.org/b/id/15244080-L.jpg","854":"https://covers.openlibrary.org/b/id/7153007-L.jpg","855":"https://covers.openlibrary.org/b/id/13500389-L.jpg","856":"https://covers.openlibrary.org/b/id/5427510-L.jpg","857":"https://covers.openlibrary.org/b/id/14185384-L.jpg","858":"https://covers.openlibrary.org/b/id/14845062-L.jpg","859":"https://covers.openlibrary.org/b/id/13481420-L.jpg","490":"https://cdn-images.dzcdn.net/images/cover/519400e29d268f449cf00af879e71af6/1000x1000-000000-80-0-0.jpg","491":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/1c/0f/81/1c0f818a-e458-dd84-6f1b-ccbdf5fe14d6/825646291045.jpg/600x600bb.jpg","492":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ea/9f/1a/ea9f1ab0-4cac-c925-590d-14461f676912/886446576510.jpg/600x600bb.jpg","493":"https://cdn-images.dzcdn.net/images/cover/99bfc862c81431e2b794f45b8d627ab0/1000x1000-000000-80-0-0.jpg","494":"https://cdn-images.dzcdn.net/images/cover/2d2693e7624b9dc4689a0bd7970532bd/1000x1000-000000-80-0-0.jpg","495":"https://cdn-images.dzcdn.net/images/cover/7afcacc90a6157f3cc4e4f8c6b95f3a6/1000x1000-000000-80-0-0.jpg","496":"https://cdn-images.dzcdn.net/images/cover/638ad930e4f20376e8a2851d9c41be00/1000x1000-000000-80-0-0.jpg","497":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ff/ea/28/ffea28a4-988a-f02e-7e1a-8566db3cab02/mzi.uoqucyoy.jpg/600x600bb.jpg","498":"https://cdn-images.dzcdn.net/images/cover/122a6ace3852ad75a05aa435d17b38b3/1000x1000-000000-80-0-0.jpg","499":"https://cdn-images.dzcdn.net/images/cover/2af56dee5db12e4af6323afa26257ccf/1000x1000-000000-80-0-0.jpg","500":"https://cdn-images.dzcdn.net/images/cover/2cc429d96d3b86aa2f58c4ccf1c942a5/1000x1000-000000-80-0-0.jpg","501":"https://is1-ssl.mzstatic.com/image/thumb/Music6/v4/f4/96/b8/f496b8bd-ec9f-13e1-9413-a621136f78c7/cover.jpg/600x600bb.jpg","502":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/b5/13/5d/b5135d6b-97e1-19cb-4234-5f711b77972e/098787077766.png/600x600bb.jpg","503":"https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/06/04/db/0604db2a-2970-19e1-c550-21b2cf87dec1/098787088861.png/600x600bb.jpg","504":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/0d/83/fd/0d83fd2e-1cb5-7965-b392-f91f80188290/508.jpg/600x600bb.jpg","505":"https://is1-ssl.mzstatic.com/image/thumb/Music/78/c6/06/mzi.wzxrrwjx.jpg/600x600bb.jpg","506":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/6d/fc/5f/6dfc5f8a-0d71-2920-c79c-9484ab06a1d2/781484039020.png/600x600bb.jpg","507":"https://cdn-images.dzcdn.net/images/cover/e2afba46536b64fbe89b77292073b958/1000x1000-000000-80-0-0.jpg","508":"https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/9d/0f/1c/9d0f1c2b-2fae-d8ac-3920-ce9ec5bc85b5/7982.jpg/600x600bb.jpg","509":"https://is1-ssl.mzstatic.com/image/thumb/Music/e5/04/f9/mzi.nzjojrwa.jpg/600x600bb.jpg","510":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/f8/3f/5f/f83f5f67-f8d6-626a-ae9a-3f16c5b0af5d/0801061019532.png/600x600bb.jpg","511":"https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/a3/f1/79/a3f17926-28ca-c3a2-6487-77595e677376/5034202025450_cover.jpg/600x600bb.jpg","513":"https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/d1/f9/26/d1f926e7-e996-7166-3744-0710a82177ac/017046664455.jpg/600x600bb.jpg","514":"https://cdn-images.dzcdn.net/images/cover/09ed4d352ba3b9992b9bc4a2aac12d32/1000x1000-000000-80-0-0.jpg","515":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/e8/43/5f/e8435ffa-b6b9-b171-40ab-4ff3959ab661/886443919266.jpg/600x600bb.jpg","516":"https://cdn-images.dzcdn.net/images/cover/ad3dda2e1b770ad143d5dbfeb667fa39/1000x1000-000000-80-0-0.jpg","517":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/73/c6/ed/73c6edb3-924c-27f0-28f8-1470906d6780/cover.jpg/600x600bb.jpg","518":"https://cdn-images.dzcdn.net/images/cover/14e62ec4de9dd00e8b01e360e9f197a8/1000x1000-000000-80-0-0.jpg","519":"https://cdn-images.dzcdn.net/images/cover/e5017915a9e3143750b08462c882aeca/1000x1000-000000-80-0-0.jpg","520":"https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/dd/21/98/dd2198d3-7d38-f3ee-4801-efecfd25b024/5060236630209_1.jpg/600x600bb.jpg","522":"https://cdn-images.dzcdn.net/images/cover/6546a90c88e20e6e8f1dc519d64012ab/1000x1000-000000-80-0-0.jpg","523":"https://cdn-images.dzcdn.net/images/cover/c7f33de976b4c3465e2a5b230906c98e/1000x1000-000000-80-0-0.jpg","524":"https://cdn-images.dzcdn.net/images/cover/2997ab06ce41e0f172ae8033259daf53/1000x1000-000000-80-0-0.jpg","525":"https://cdn-images.dzcdn.net/images/cover/7bb0b356418fbb275c0c3db7259128d7/1000x1000-000000-80-0-0.jpg","526":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/82/33/6e/82336ed3-3d1b-e920-b0a7-61775acd0f33/20UM1IM14847.rgb.jpg/600x600bb.jpg","527":"https://cdn-images.dzcdn.net/images/cover/b29d1070377b784384c2456093f96a66/1000x1000-000000-80-0-0.jpg","528":"https://cdn-images.dzcdn.net/images/cover/0a6f32569d4785c5ef82f581086f4302/1000x1000-000000-80-0-0.jpg","529":"https://cdn-images.dzcdn.net/images/cover/c9f9dbb45882f60cdcd4d66953aeaed7/1000x1000-000000-80-0-0.jpg","530":"https://cdn-images.dzcdn.net/images/cover/d1833fd04e46b042583fb0b67ca66013/1000x1000-000000-80-0-0.jpg","531":"https://is1-ssl.mzstatic.com/image/thumb/Music/e8/ae/99/mzi.xhenrfvl.jpg/600x600bb.jpg","532":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/10/56/e6/1056e644-629e-ea6b-67a9-9fd579a83c1c/0859381159421.jpg/600x600bb.jpg","533":"https://is1-ssl.mzstatic.com/image/thumb/Music/v4/20/3e/72/203e720c-2373-e626-6d68-e64c49a74d55/825646307524.jpg/600x600bb.jpg","535":"https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/05/e3/65/05e365e6-c318-e16d-0a27-1d896ba231f2/mzi.hvktyhmz.jpg/600x600bb.jpg","536":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/23/e8/92/23e892a3-6194-2a6a-93aa-fa9010566824/mzi.aqelopve.jpg/600x600bb.jpg","537":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/ca/06/19/ca061956-688a-56fc-845e-9df14c6fcf14/mzi.gpiharyr.jpg/600x600bb.jpg","538":"https://is1-ssl.mzstatic.com/image/thumb/Features124/v4/cb/90/06/cb90066e-90a8-f921-3f06-52a3087d4342/dj.swhhwots.jpg/600x600bb.jpg","539":"https://cdn-images.dzcdn.net/images/cover/608e6114bb1e0a7f3a512538d7bd9248/1000x1000-000000-80-0-0.jpg","541":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/20/02/1e/20021e77-06d1-b186-48ba-4b42eb3399d3/888880242693.jpg/600x600bb.jpg","542":"https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/b6/4d/93/b64d9383-74b7-9b5f-1706-7d51437da544/196872891805.jpg/600x600bb.jpg","543":"https://is1-ssl.mzstatic.com/image/thumb/Music/65/db/19/mzi.kjbtdqda.jpg/600x600bb.jpg","544":"https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f9/35/0a/f9350af0-7438-b6a5-ad36-b61265ffb3e2/886446349664.jpg/600x600bb.jpg","545":"https://cdn-images.dzcdn.net/images/cover/ba8921b0d681c9d432ca69f537b68ab5/1000x1000-000000-80-0-0.jpg","546":"https://cdn-images.dzcdn.net/images/cover/63593ab6be8e57a118b9b53784eda751/1000x1000-000000-80-0-0.jpg","547":"https://cdn-images.dzcdn.net/images/cover/c600c9333fec238b7ac9ee691817f7cc/1000x1000-000000-80-0-0.jpg","548":"https://cdn-images.dzcdn.net/images/cover/763cd442c23f5d9c64d8f9923a9e814c/1000x1000-000000-80-0-0.jpg","549":"https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/86/72/30/86723032-da83-af74-0888-7cb7588130d6/0044003196520_Cover.jpg/600x600bb.jpg","550":"https://cdn-images.dzcdn.net/images/cover/6a7fbeeb7632c81774d13d2bd0cc0f0b/1000x1000-000000-80-0-0.jpg","551":"https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1a/37/d1/1a37d1b1-8508-54f2-f541-bf4e437dda76/19UMGIM05028.rgb.jpg/600x600bb.jpg","552":"https://cdn-images.dzcdn.net/images/cover/885b9bd8ed06098c8eddee790b81bca4/1000x1000-000000-80-0-0.jpg","553":"https://cdn-images.dzcdn.net/images/cover/853ec53d2c47f7c0170530db2ccc9353/1000x1000-000000-80-0-0.jpg","921":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/b7/73/47/b773474c-0534-4e80-480c-b00aa32f25d4/mza_3756570108403768713.png/600x600bb.jpg","922":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/85/df/53/85df5334-0fae-28a9-2bc4-b97b81061d0e/mza_10839245066228881011.jpg/600x600bb.jpg","923":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts126/v4/3a/f8/4a/3af84a2d-8b4e-3e52-2910-2d98f2beb5db/mza_11754819811678253838.png/600x600bb.jpg","924":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/1b/80/b1/1b80b146-8608-f76f-97e7-7a2317549c35/mza_14115126871478479568.jpg/600x600bb.jpg","925":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/aa/82/91/aa82912f-23ee-6f6a-583c-a4e993164d0e/mza_12111158076643383507.jpg/600x600bb.jpg","926":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/94/ca/7d/94ca7dfa-3a90-ce42-a07a-ee2b5b95f875/mza_2396632216888233532.jpg/600x600bb.jpg","927":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts125/v4/ec/d6/60/ecd660d3-f7d4-b92f-4043-7671b3459b25/mza_16584089291257984575.jpg/600x600bb.jpg","929":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/32/14/4a/32144ad4-4b4a-ce1d-9a0b-1abe513c03cc/mza_3618524122768389816.jpg/600x600bb.jpg","930":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/44/dc/61/44dc6141-25e9-5bb3-e19e-a2337233d19e/mza_5506771870755587769.jpg/600x600bb.jpg","931":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts122/v4/8b/14/d0/8b14d040-414c-92a6-21f8-04fb72d8d926/mza_13560057034834656474.jpeg/600x600bb.jpg","932":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/c6/02/8a/c6028ab7-bffd-db83-53e4-34a4ea9bef21/mza_16944101310108746053.jpg/600x600bb.jpg","933":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/b1/93/5f/b1935f9f-35be-9144-e813-626bd8dabfb4/mza_4132654708551836825.jpg/600x600bb.jpg","934":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts115/v4/f8/4e/90/f84e901e-350a-72e8-72b7-d5f481ba5049/mza_6627623194602424065.jpg/600x600bb.jpg","935":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts221/v4/05/7b/35/057b3588-c74c-0334-d8ef-c6b8166d4afc/mza_12324100546486323942.jpg/600x600bb.jpg","936":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/d0/23/60/d02360bb-d259-0b5a-9a36-191fc0b9ada7/mza_16956768187482662583.jpeg/600x600bb.jpg","937":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts125/v4/1d/ef/68/1def6898-428a-b0bf-53dd-9f7568a444ca/mza_10353248682810255217.jpg/600x600bb.jpg","938":"https://is1-ssl.mzstatic.com/image/thumb/Podcasts116/v4/a3/ac/c9/a3acc935-4625-e391-829e-d794f97ac86b/mza_10741781644786362242.jpg/600x600bb.jpg","939":"https://cdn-images.dzcdn.net/images/cover/2bce86d92eb6fa3d61f486caf8c85455/1000x1000-000000-80-0-0.jpg","940":"https://cdn-images.dzcdn.net/images/cover/5f8baa0930670acc9193c61032ccf1d3/1000x1000-000000-80-0-0.jpg","941":"https://cdn-images.dzcdn.net/images/cover/71ab282dd297ce5b9e2e1f24f793bbbe/1000x1000-000000-80-0-0.jpg","942":"https://cdn-images.dzcdn.net/images/cover/2740d889d03b3f164d5a9baef356c99d/1000x1000-000000-80-0-0.jpg","943":"https://cdn-images.dzcdn.net/images/cover/73e0d8c0bc3bc98b2686ea6b1ec61a4f/1000x1000-000000-80-0-0.jpg","944":"https://cdn-images.dzcdn.net/images/cover/fe2973f837babb9b6de178cdcb93f095/1000x1000-000000-80-0-0.jpg","945":"https://cdn-images.dzcdn.net/images/cover/8c60604b5341b6ff84c79d20a68b03ec/1000x1000-000000-80-0-0.jpg","946":"https://cdn-images.dzcdn.net/images/cover/77f6bd4ff35dcd4bf075819767a66d85/1000x1000-000000-80-0-0.jpg","947":"https://cdn-images.dzcdn.net/images/cover/dfd5a96d3e47a50989785a61a7a6fc7a/1000x1000-000000-80-0-0.jpg","948":"https://cdn-images.dzcdn.net/images/cover/077fa0abb5ed6919e9f64efbd344b14a/1000x1000-000000-80-0-0.jpg","949":"https://cdn-images.dzcdn.net/images/cover/025df5379544f62507e9ef4cd7af7c82/1000x1000-000000-80-0-0.jpg","950":"https://cdn-images.dzcdn.net/images/cover/7274189d73b1d4c46835e2d019da4159/1000x1000-000000-80-0-0.jpg","951":"https://cdn-images.dzcdn.net/images/cover/9387f523c9428ae5a30ccd1b037f1bb4/1000x1000-000000-80-0-0.jpg","952":"https://cdn-images.dzcdn.net/images/cover/34ccd772aabf94e9c65b7fba8c26c6ac/1000x1000-000000-80-0-0.jpg","953":"https://cdn-images.dzcdn.net/images/cover/cbf719531ee7392502c0e513929c3b25/1000x1000-000000-80-0-0.jpg","954":"https://cdn-images.dzcdn.net/images/cover/785c8e06b10d59f405706fc7c1292d73/1000x1000-000000-80-0-0.jpg","955":"https://cdn-images.dzcdn.net/images/cover/025df5379544f62507e9ef4cd7af7c82/1000x1000-000000-80-0-0.jpg","956":"https://cdn-images.dzcdn.net/images/cover/bd2cad68c61c065079bcebc007fd50d9/1000x1000-000000-80-0-0.jpg","957":"https://cdn-images.dzcdn.net/images/cover/32fd5cf3a25370c5d6a0b69080322242/1000x1000-000000-80-0-0.jpg","958":"https://cdn-images.dzcdn.net/images/cover/05c8f2adafae26850b6793fc6cf57060/1000x1000-000000-80-0-0.jpg","959":"https://cdn-images.dzcdn.net/images/cover/611da8090ee41243f27bdf5ca51e0810/1000x1000-000000-80-0-0.jpg","960":"https://cdn-images.dzcdn.net/images/cover/883edf51bd4b1e702cfac513cb7037ec/1000x1000-000000-80-0-0.jpg","961":"https://cdn-images.dzcdn.net/images/cover/583c82718a93d30b475c8f5bb73c273a/1000x1000-000000-80-0-0.jpg","962":"https://cdn-images.dzcdn.net/images/cover/8abe00d01ddbd9f481a309bdf56b5784/1000x1000-000000-80-0-0.jpg","963":"https://cdn-images.dzcdn.net/images/cover/056581d10a0139922df04ffb4e621fda/1000x1000-000000-80-0-0.jpg","964":"https://cdn-images.dzcdn.net/images/cover/f794dd1931dac42fc13f938850b686c6/1000x1000-000000-80-0-0.jpg","965":"https://cdn-images.dzcdn.net/images/cover/f85e183081d11b78958501862131cb32/1000x1000-000000-80-0-0.jpg","966":"https://cdn-images.dzcdn.net/images/cover/30a6bd3549f923ae529321b18a41d149/1000x1000-000000-80-0-0.jpg","967":"https://cdn-images.dzcdn.net/images/cover/8abe00d01ddbd9f481a309bdf56b5784/1000x1000-000000-80-0-0.jpg","968":"https://cdn-images.dzcdn.net/images/cover/c47993b8d777ae9d2b12519e18433d24/1000x1000-000000-80-0-0.jpg","969":"https://cdn-images.dzcdn.net/images/cover/7e1090f42ada72f8ee6746edf03d0645/1000x1000-000000-80-0-0.jpg","970":"https://cdn-images.dzcdn.net/images/cover/b28751082f8a848bb60595c397f7ade6/1000x1000-000000-80-0-0.jpg","971":"https://cdn-images.dzcdn.net/images/cover/d1355cb676e14de85c3fa310f47a2fce/1000x1000-000000-80-0-0.jpg","972":"https://cdn-images.dzcdn.net/images/cover/174ea1085cf0a19434370d8ede843925/1000x1000-000000-80-0-0.jpg","973":"https://cdn-images.dzcdn.net/images/cover/e35dc7a41abff9ff8636fafec6736472/1000x1000-000000-80-0-0.jpg","974":"https://cdn-images.dzcdn.net/images/cover/9943008aa92073387bd72202d2c26590/1000x1000-000000-80-0-0.jpg","975":"https://cdn-images.dzcdn.net/images/cover/7cc9ecba01acdedec62f04e03c0c6bc2/1000x1000-000000-80-0-0.jpg","976":"https://cdn-images.dzcdn.net/images/cover/b617c6255ba734c2ff1818725c16e6f2/1000x1000-000000-80-0-0.jpg","977":"https://cdn-images.dzcdn.net/images/cover/361828b01a74d3be0e8dfefe32ff5a80/1000x1000-000000-80-0-0.jpg","978":"https://cdn-images.dzcdn.net/images/cover/d7fdf3c1ced360aa7fc183aebe168193/1000x1000-000000-80-0-0.jpg","979":"https://cdn-images.dzcdn.net/images/cover/601e98b6fb0eaf31c2d3f0337c928c91/1000x1000-000000-80-0-0.jpg","980":"https://cdn-images.dzcdn.net/images/cover/7e0c7678d125dcb755ccda28356156ff/1000x1000-000000-80-0-0.jpg","981":"https://cdn-images.dzcdn.net/images/cover/1426ff8f5750b938ca725e2e3a9aa345/1000x1000-000000-80-0-0.jpg","982":"https://cdn-images.dzcdn.net/images/cover/32b7b5516410d9f4f44242e08042a2d1/1000x1000-000000-80-0-0.jpg","983":"https://cdn-images.dzcdn.net/images/cover/6b18fc5dc73a9a4c7aa0e54c08ac3b74/1000x1000-000000-80-0-0.jpg","984":"https://cdn-images.dzcdn.net/images/cover/a967b68dfddf01026a0c45b2b238ab56/1000x1000-000000-80-0-0.jpg","985":"https://cdn-images.dzcdn.net/images/cover/49913b4ec0d0c486d33933f6a0cfb4a5/1000x1000-000000-80-0-0.jpg","986":"https://cdn-images.dzcdn.net/images/cover/d4d409eb57d516348a966b9c91c87b02/1000x1000-000000-80-0-0.jpg","987":"https://cdn-images.dzcdn.net/images/cover/5f3f42ae209b7c36cc91a9b99a7ad7a1/1000x1000-000000-80-0-0.jpg","988":"https://cdn-images.dzcdn.net/images/cover/847dff5eaec29560b4297f78c6d807f0/1000x1000-000000-80-0-0.jpg","989":"https://cdn-images.dzcdn.net/images/cover/58f60dd4243650104f1fb273b1da7f95/1000x1000-000000-80-0-0.jpg","990":"https://cdn-images.dzcdn.net/images/cover/f707a7e4b577d7b1ee45e6d311a56e28/1000x1000-000000-80-0-0.jpg","991":"https://cdn-images.dzcdn.net/images/cover/cf7ffd86bdd8ea3730e08889831e5d5e/1000x1000-000000-80-0-0.jpg","992":"https://cdn-images.dzcdn.net/images/cover/de0dfbc95a7e2ad688bd0fc667a16258/1000x1000-000000-80-0-0.jpg","993":"https://cdn-images.dzcdn.net/images/cover/6848d61f96537da3546d1d9f27357bed/1000x1000-000000-80-0-0.jpg","994":"https://cdn-images.dzcdn.net/images/cover/2697da9ebd0094d6d27429b972bd2196/1000x1000-000000-80-0-0.jpg","995":"https://cdn-images.dzcdn.net/images/cover/d83ab9d99a593f16f627fa9fc718d98d/1000x1000-000000-80-0-0.jpg","996":"https://cdn-images.dzcdn.net/images/cover/baa82ab29ec5879f9a7c293e45f47293/1000x1000-000000-80-0-0.jpg","997":"https://cdn-images.dzcdn.net/images/cover/ca3b87472e42addebd9c5e11cfd9e2b5/1000x1000-000000-80-0-0.jpg","998":"https://cdn-images.dzcdn.net/images/cover/09603c47a1af257164238fdcd29add8f/1000x1000-000000-80-0-0.jpg","999":"https://cdn-images.dzcdn.net/images/cover/6c1daae1c1c2fc936cecc6ee35fcf0d0/1000x1000-000000-80-0-0.jpg","1000":"https://cdn-images.dzcdn.net/images/cover/d15184930f51408665d995d53211b13f/1000x1000-000000-80-0-0.jpg","1001":"https://cdn-images.dzcdn.net/images/cover/b0df9f2290b36e851bf6affc07a10a99/1000x1000-000000-80-0-0.jpg","1002":"https://cdn-images.dzcdn.net/images/cover/7c4cfe6e2b7f6dc077e913a296d02537/1000x1000-000000-80-0-0.jpg","1003":"https://cdn-images.dzcdn.net/images/cover/f9f10fa9169a55b9d2e06a9b17527263/1000x1000-000000-80-0-0.jpg","1004":"https://cdn-images.dzcdn.net/images/cover/a0475e91b57decb77606a7e85b68f492/1000x1000-000000-80-0-0.jpg","1005":"https://cdn-images.dzcdn.net/images/cover/212c694a2e262a226b4832a36f8e6c63/1000x1000-000000-80-0-0.jpg","1006":"https://cdn-images.dzcdn.net/images/cover/b7c69053f9f6e0b019550844a191d616/1000x1000-000000-80-0-0.jpg","1007":"https://cdn-images.dzcdn.net/images/cover/c5c136841bbf47c1dc198d6b5a8bba83/1000x1000-000000-80-0-0.jpg","1008":"https://cdn-images.dzcdn.net/images/cover/3861e89927aefdf6da443fa9bb8d4c65/1000x1000-000000-80-0-0.jpg","1009":"https://cdn-images.dzcdn.net/images/cover/db64361eaee05e10a10a4201c7598f46/1000x1000-000000-80-0-0.jpg","1010":"https://cdn-images.dzcdn.net/images/cover/bb555088d6be0371389c9f18d6e25f64/1000x1000-000000-80-0-0.jpg","1011":"https://cdn-images.dzcdn.net/images/cover/a84c45f9f56f7ad97a6d2e4ff5c5b747/1000x1000-000000-80-0-0.jpg","1012":"https://cdn-images.dzcdn.net/images/cover/bf31c774b6e0de9b15d0a8a09aa42967/1000x1000-000000-80-0-0.jpg","1013":"https://cdn-images.dzcdn.net/images/cover/9f7733be0a568dbd817dfb0c0c53507e/1000x1000-000000-80-0-0.jpg","1014":"https://cdn-images.dzcdn.net/images/cover/328336a33b7094e69c65b3ab3d26cbf7/1000x1000-000000-80-0-0.jpg","1015":"https://cdn-images.dzcdn.net/images/cover/902668f8c29bcfb92935570add5564f6/1000x1000-000000-80-0-0.jpg","1016":"https://cdn-images.dzcdn.net/images/cover/957f3657dd202c1eda65a6dd7c5a2cf1/1000x1000-000000-80-0-0.jpg","1017":"https://cdn-images.dzcdn.net/images/cover/4e9f351f59b2e86e6f0bfd9d6a4617c7/1000x1000-000000-80-0-0.jpg","1018":"https://cdn-images.dzcdn.net/images/cover/0dd6cd0e783f1505cd57778953ab77a1/1000x1000-000000-80-0-0.jpg","1019":"https://cdn-images.dzcdn.net/images/cover/44e85c6297e4b37127a97779714db5df/1000x1000-000000-80-0-0.jpg","1020":"https://cdn-images.dzcdn.net/images/cover/99fe98e4eba56cac81b2780b96f6279e/1000x1000-000000-80-0-0.jpg","1021":"https://cdn-images.dzcdn.net/images/cover/066ee27d9595c8e5d712914d390da525/1000x1000-000000-80-0-0.jpg","1022":"https://cdn-images.dzcdn.net/images/cover/bbee5171f00be7cb4f332fa8a709e2b6/1000x1000-000000-80-0-0.jpg","1023":"https://cdn-images.dzcdn.net/images/cover/685dd29419fad86281e3ec4ffba23823/1000x1000-000000-80-0-0.jpg","1024":"https://cdn-images.dzcdn.net/images/cover/aebe40b2139578eb681392711e41e47d/1000x1000-000000-80-0-0.jpg","1025":"https://cdn-images.dzcdn.net/images/cover/f9dbb4cda99ac99dda512caa9d416aa5/1000x1000-000000-80-0-0.jpg","1026":"https://cdn-images.dzcdn.net/images/cover/c4a629cd1debffc91aa0a766391104d9/1000x1000-000000-80-0-0.jpg","1027":"https://cdn-images.dzcdn.net/images/cover/77c6c9794befa6f309d65cc57027e7a1/1000x1000-000000-80-0-0.jpg","1028":"https://cdn-images.dzcdn.net/images/cover/ad5632c36eabcc878ec7b3bd4f6cee44/1000x1000-000000-80-0-0.jpg","1029":"https://cdn-images.dzcdn.net/images/cover/cd494edfc8277f853c2a71ec814be65a/1000x1000-000000-80-0-0.jpg","1030":"https://cdn-images.dzcdn.net/images/cover/999a2a9d55ae248058ecf4a490f2e2f9/1000x1000-000000-80-0-0.jpg","1031":"https://cdn-images.dzcdn.net/images/cover/761a31234fff2964f7ac3db8d2c127ce/1000x1000-000000-80-0-0.jpg","1032":"https://cdn-images.dzcdn.net/images/cover/f33bba703478919be58508a1dffbe758/1000x1000-000000-80-0-0.jpg","1033":"https://cdn-images.dzcdn.net/images/cover/14adfcec86effcc81275e0bea55aa236/1000x1000-000000-80-0-0.jpg","1034":"https://cdn-images.dzcdn.net/images/cover/44e079a8663a61f5f092f6a3e3b278c9/1000x1000-000000-80-0-0.jpg","1035":"https://cdn-images.dzcdn.net/images/cover/16fa0eb46617649e9f7278039fcc5248/1000x1000-000000-80-0-0.jpg","1036":"https://cdn-images.dzcdn.net/images/cover/dfdc0e8f03e705b41e54b699485607f8/1000x1000-000000-80-0-0.jpg","1037":"https://cdn-images.dzcdn.net/images/cover/d98eaccfbb945bdf68241d6de7fe6a49/1000x1000-000000-80-0-0.jpg","1038":"https://cdn-images.dzcdn.net/images/cover/de3cda85226b6b60bf5eece6d7465bd3/1000x1000-000000-80-0-0.jpg","1039":"https://cdn-images.dzcdn.net/images/cover/4a8457be10e5f1701a26a58eb6b689df/1000x1000-000000-80-0-0.jpg","1040":"https://cdn-images.dzcdn.net/images/cover/6d008671c5d059141bfb79587a92c1ca/1000x1000-000000-80-0-0.jpg","1041":"https://cdn-images.dzcdn.net/images/cover/df58b6cfe4652a5f9f829e8e0fa4490e/1000x1000-000000-80-0-0.jpg","1042":"https://cdn-images.dzcdn.net/images/cover/c72e7cab03e497eb005c3490f3be703d/1000x1000-000000-80-0-0.jpg","1043":"https://cdn-images.dzcdn.net/images/cover/8ce1f86d9d3ab7bf05bf9a8f5fba3c0e/1000x1000-000000-80-0-0.jpg","1044":"https://cdn-images.dzcdn.net/images/cover/a5a997623f133b22515b8fdf787a4514/1000x1000-000000-80-0-0.jpg","1045":"https://cdn-images.dzcdn.net/images/cover/5fa8173844e5a5206e2ae9708ed2350d/1000x1000-000000-80-0-0.jpg","1046":"https://cdn-images.dzcdn.net/images/cover/17126f1338dfb9743ccf1b54b2c7ab2b/1000x1000-000000-80-0-0.jpg","1047":"https://cdn-images.dzcdn.net/images/cover/06463e9688e247c48d3ecb1906e96425/1000x1000-000000-80-0-0.jpg","1048":"https://cdn-images.dzcdn.net/images/cover/b570890728621ec68d5c5558164c3945/1000x1000-000000-80-0-0.jpg","1049":"https://cdn-images.dzcdn.net/images/cover/2885f9834073b9c876cc18aa1725e199/1000x1000-000000-80-0-0.jpg","1050":"https://cdn-images.dzcdn.net/images/cover/8bab29567af09dd65f32e097a55b1d5e/1000x1000-000000-80-0-0.jpg","1051":"https://cdn-images.dzcdn.net/images/cover/065488ac8a189f81bda4a05e9450302d/1000x1000-000000-80-0-0.jpg","1052":"https://cdn-images.dzcdn.net/images/cover/a8408cdc6a88a4f09cd50d182b411e85/1000x1000-000000-80-0-0.jpg","1053":"https://cdn-images.dzcdn.net/images/cover/a0a3490c4f0c57bb12b72b445b664537/1000x1000-000000-80-0-0.jpg","1054":"https://cdn-images.dzcdn.net/images/cover/b37555cd0a17e1591bac8a644d2d8e9d/1000x1000-000000-80-0-0.jpg","1055":"https://cdn-images.dzcdn.net/images/cover/0280c7e829905b22c7d5f63828ef57c8/1000x1000-000000-80-0-0.jpg","1056":"https://cdn-images.dzcdn.net/images/cover/ddad943c36f071dbd2c87044f044df6f/1000x1000-000000-80-0-0.jpg","1057":"https://cdn-images.dzcdn.net/images/cover/af3eee75800de523f123a7d10f956262/1000x1000-000000-80-0-0.jpg","1058":"https://cdn-images.dzcdn.net/images/cover/726cb75a4bef00edeaa4976e995158e2/1000x1000-000000-80-0-0.jpg","1059":"https://cdn-images.dzcdn.net/images/cover/35a8df9cac54c32aa8842d88988c02d6/1000x1000-000000-80-0-0.jpg","1060":"https://cdn-images.dzcdn.net/images/cover/eeff461069ce10d23cb66c4c5dac4435/1000x1000-000000-80-0-0.jpg","1061":"https://cdn-images.dzcdn.net/images/cover/e57e62d4255d2f50a009133572dd070f/1000x1000-000000-80-0-0.jpg","1062":"https://cdn-images.dzcdn.net/images/cover/37d94ce58f93141cc1deec35776c7887/1000x1000-000000-80-0-0.jpg","1063":"https://cdn-images.dzcdn.net/images/cover/c0931bef2170837ee3ac6c0089cd30e1/1000x1000-000000-80-0-0.jpg","1064":"https://cdn-images.dzcdn.net/images/cover/cf79e7f4984cb9ed21dbf290aa8fc359/1000x1000-000000-80-0-0.jpg","1065":"https://cdn-images.dzcdn.net/images/cover/183bc5aa91107d8c73163e76eb4f2778/1000x1000-000000-80-0-0.jpg","1066":"https://cdn-images.dzcdn.net/images/cover/d9ce98d0ce7479532811ca3c0a23b0f4/1000x1000-000000-80-0-0.jpg","1067":"https://cdn-images.dzcdn.net/images/cover/afc828aa1b2865a89f6910f0280a6b31/1000x1000-000000-80-0-0.jpg","1068":"https://cdn-images.dzcdn.net/images/cover/af172f3633b205f7d59808e5d369f120/1000x1000-000000-80-0-0.jpg","1069":"https://cdn-images.dzcdn.net/images/cover/0b63b80119029133dcad84c9d8d8e12f/1000x1000-000000-80-0-0.jpg","1070":"https://cdn-images.dzcdn.net/images/cover/55243772a69526e9034c794cdd602d2d/1000x1000-000000-80-0-0.jpg","1071":"https://cdn-images.dzcdn.net/images/cover/21d2cb40267581bbc2ebc6d7359cf0b2/1000x1000-000000-80-0-0.jpg","1072":"https://cdn-images.dzcdn.net/images/cover/ab398a9a67019ff41ea2be525eee499b/1000x1000-000000-80-0-0.jpg","1073":"https://cdn-images.dzcdn.net/images/cover/c338e40891a441d113a5d15d2de4d042/1000x1000-000000-80-0-0.jpg","1074":"https://cdn-images.dzcdn.net/images/cover/ff256d45b3351767b47c037575de0f14/1000x1000-000000-80-0-0.jpg","1075":"https://cdn-images.dzcdn.net/images/cover/10e059141b96abd655a783612da5f428/1000x1000-000000-80-0-0.jpg","1076":"https://cdn-images.dzcdn.net/images/cover/522e2e250751145f818f2f347160bba5/1000x1000-000000-80-0-0.jpg","1077":"https://cdn-images.dzcdn.net/images/cover/333fdf5bbbdecaa4cdb3110f04bf0734/1000x1000-000000-80-0-0.jpg","1078":"https://cdn-images.dzcdn.net/images/cover/16962161baa6b3ec5f81bb2e04fc7b8a/1000x1000-000000-80-0-0.jpg","1079":"https://cdn-images.dzcdn.net/images/cover/346a9a5fb81c4bdfa6ff1891fb809eba/1000x1000-000000-80-0-0.jpg","1080":"https://cdn-images.dzcdn.net/images/cover/18e800f2dcf58f5a8b7d4be394a2febd/1000x1000-000000-80-0-0.jpg","1081":"https://cdn-images.dzcdn.net/images/cover/43ac4f02629b6cdd95d94ad20f65dc50/1000x1000-000000-80-0-0.jpg","1082":"https://cdn-images.dzcdn.net/images/cover/6edb55307d8c2492d137f6486a28255a/1000x1000-000000-80-0-0.jpg","1083":"https://cdn-images.dzcdn.net/images/cover/d9617dccc1055cd77b23e5e7a5ab247b/1000x1000-000000-80-0-0.jpg","1084":"https://cdn-images.dzcdn.net/images/cover/d21cb1a623b902e96580ce6bc793eda9/1000x1000-000000-80-0-0.jpg","1085":"https://cdn-images.dzcdn.net/images/cover/cd6c5c8729b9b051a2e5d9a5a033ea08/1000x1000-000000-80-0-0.jpg","1086":"https://cdn-images.dzcdn.net/images/cover/a7112fab978af34ff2c7a7e5f545dc6b/1000x1000-000000-80-0-0.jpg","1087":"https://cdn-images.dzcdn.net/images/cover/0a787c1e2895f44c4f4968c29482eba6/1000x1000-000000-80-0-0.jpg","1088":"https://cdn-images.dzcdn.net/images/cover/bb791afc58aead4c1f2e028190f25b34/1000x1000-000000-80-0-0.jpg","1089":"https://cdn-images.dzcdn.net/images/cover/a1041dd029a6ac9dd7eeb9f51c99517c/1000x1000-000000-80-0-0.jpg","1090":"https://cdn-images.dzcdn.net/images/cover/c059e5590730d45438883ce10b6ed442/1000x1000-000000-80-0-0.jpg","1091":"https://cdn-images.dzcdn.net/images/cover/f027a769b2e2df27ebccdbc28b9b49a1/1000x1000-000000-80-0-0.jpg","1092":"https://cdn-images.dzcdn.net/images/cover/c2cf21634eeee5fb80ced12d52b9b75c/1000x1000-000000-80-0-0.jpg","1093":"https://cdn-images.dzcdn.net/images/cover/2dccc50691ebe4c5b38f5b7585446ed5/1000x1000-000000-80-0-0.jpg","1094":"https://cdn-images.dzcdn.net/images/cover/663d3b1d7b868d60ccd828d4b7e637de/1000x1000-000000-80-0-0.jpg","1095":"https://cdn-images.dzcdn.net/images/cover/99372c3e684669dfd38d4969e537174f/1000x1000-000000-80-0-0.jpg","1096":"https://cdn-images.dzcdn.net/images/cover/cecd843fa375ce3f4a8c4a4e8524e591/1000x1000-000000-80-0-0.jpg","1097":"https://cdn-images.dzcdn.net/images/cover/c3bd92e88e7cbf443e5ee99f365ba042/1000x1000-000000-80-0-0.jpg","1098":"https://cdn-images.dzcdn.net/images/cover/68ecfaa6d4fa38ee7b8fefc63ef92755/1000x1000-000000-80-0-0.jpg","1099":"https://cdn-images.dzcdn.net/images/cover/47ccc8f8625c5ad043c82904a31e00f8/1000x1000-000000-80-0-0.jpg","1100":"https://cdn-images.dzcdn.net/images/cover/eb83595503696e0558b0391e23be7eb7/1000x1000-000000-80-0-0.jpg","1101":"https://cdn-images.dzcdn.net/images/cover/e235027c2769e54586f6509f2dca2a2c/1000x1000-000000-80-0-0.jpg","1102":"https://cdn-images.dzcdn.net/images/cover/6973b34fe9d46afa51f660577795e69a/1000x1000-000000-80-0-0.jpg","1103":"https://cdn-images.dzcdn.net/images/cover/442d8b80466030dfe361a3f46d6f6f77/1000x1000-000000-80-0-0.jpg","1104":"https://cdn-images.dzcdn.net/images/cover/c9b5f14d875118d5230e15efaf8663c0/1000x1000-000000-80-0-0.jpg","1105":"https://cdn-images.dzcdn.net/images/cover/83d9795588bb6d7faff5414ee218a2d1/1000x1000-000000-80-0-0.jpg","1106":"https://cdn-images.dzcdn.net/images/cover/20cfe353aaa45f2a6e853f594a4f7648/1000x1000-000000-80-0-0.jpg","1107":"https://cdn-images.dzcdn.net/images/cover/baadb95923dc94dc0f5a3b1d33cf2928/1000x1000-000000-80-0-0.jpg","1108":"https://cdn-images.dzcdn.net/images/cover/54e1885a46c608ddfc902e7dd0c34357/1000x1000-000000-80-0-0.jpg","1109":"https://cdn-images.dzcdn.net/images/cover/c9b5f14d875118d5230e15efaf8663c0/1000x1000-000000-80-0-0.jpg","1110":"https://cdn-images.dzcdn.net/images/cover/9b13a9a9de489eb98fde2f3dc8e9d08e/1000x1000-000000-80-0-0.jpg","1111":"https://cdn-images.dzcdn.net/images/cover/39cd3318716561b977da382c1422bd9b/1000x1000-000000-80-0-0.jpg","1112":"https://cdn-images.dzcdn.net/images/cover/475ad5e5104e9619fd12da3eeebe8120/1000x1000-000000-80-0-0.jpg","1113":"https://cdn-images.dzcdn.net/images/cover/21bbff6d17cac0a1ec96fe5a32a8dac5/1000x1000-000000-80-0-0.jpg","1114":"https://cdn-images.dzcdn.net/images/cover/73ee2e7a43dbeaa119a62d9a15d28670/1000x1000-000000-80-0-0.jpg","1115":"https://cdn-images.dzcdn.net/images/cover/8774299d747054ce9105085ecc49041c/1000x1000-000000-80-0-0.jpg","1116":"https://cdn-images.dzcdn.net/images/cover/148bc5d71f76215f280e04fb23dec272/1000x1000-000000-80-0-0.jpg","1117":"https://cdn-images.dzcdn.net/images/cover/13c557482925a2435196fd7b50b7f097/1000x1000-000000-80-0-0.jpg","1118":"https://cdn-images.dzcdn.net/images/cover/a81cf3e4b4146b9af1e5fcff997bc4aa/1000x1000-000000-80-0-0.jpg","1119":"https://cdn-images.dzcdn.net/images/cover/04be2722d20ec9fd66ca8c591e4fd098/1000x1000-000000-80-0-0.jpg","1120":"https://cdn-images.dzcdn.net/images/cover/dd673f354ea07cfab8a00af515bf8195/1000x1000-000000-80-0-0.jpg","1121":"https://cdn-images.dzcdn.net/images/cover/87c19c193d5029cd8f38d2258a997bcf/1000x1000-000000-80-0-0.jpg","1122":"https://cdn-images.dzcdn.net/images/cover/98b8b1336473e986b5cc884d68cf0f48/1000x1000-000000-80-0-0.jpg","1123":"https://cdn-images.dzcdn.net/images/cover/3c4715f8ba1cd1f563fe5664c92e4b16/1000x1000-000000-80-0-0.jpg","1124":"https://cdn-images.dzcdn.net/images/cover/ec004c1284d1cf4dc34e572c95045e22/1000x1000-000000-80-0-0.jpg","1125":"https://cdn-images.dzcdn.net/images/cover/3328bc6c46dc45be0ae5304f012a8a61/1000x1000-000000-80-0-0.jpg","1126":"https://cdn-images.dzcdn.net/images/cover/cecb45b8a10f9ebea5db3e812621e256/1000x1000-000000-80-0-0.jpg","1127":"https://cdn-images.dzcdn.net/images/cover/353e38b3686430e791ce2169b6970fd7/1000x1000-000000-80-0-0.jpg","1128":"https://cdn-images.dzcdn.net/images/cover/8e51b8007c50aeb52cf4e8c7bb6af6e3/1000x1000-000000-80-0-0.jpg","1129":"https://cdn-images.dzcdn.net/images/cover/6c5142514b095bc3355838eb7e63507e/1000x1000-000000-80-0-0.jpg","1130":"https://cdn-images.dzcdn.net/images/cover/1076e09e75894597b198da241b4a9ee2/1000x1000-000000-80-0-0.jpg","1131":"https://cdn-images.dzcdn.net/images/cover/dbd2c1befb4ab9675095608453619a90/1000x1000-000000-80-0-0.jpg","1132":"https://cdn-images.dzcdn.net/images/cover/55021c83a522d2b3cfa30de541f94c33/1000x1000-000000-80-0-0.jpg","1133":"https://cdn-images.dzcdn.net/images/cover/65c236e1339c108927eff879c8868e5c/1000x1000-000000-80-0-0.jpg","1134":"https://cdn-images.dzcdn.net/images/cover/fa0c4e0330295d193e361e3c882d13a9/1000x1000-000000-80-0-0.jpg","1135":"https://cdn-images.dzcdn.net/images/cover/a5008b26b44fc5b5991077c3fb99bfa6/1000x1000-000000-80-0-0.jpg","1136":"https://cdn-images.dzcdn.net/images/cover/9ba11082d3d645d2de75246b251bc5d3/1000x1000-000000-80-0-0.jpg","1137":"https://cdn-images.dzcdn.net/images/cover/ca2ab19775070e35911ac697d11b0bc0/1000x1000-000000-80-0-0.jpg","1138":"https://cdn-images.dzcdn.net/images/cover/2b9be027a268f9dd9e0f949facbd15f5/1000x1000-000000-80-0-0.jpg","1139":"https://cdn-images.dzcdn.net/images/cover/e571eaa514e2a2045238ab61b1e6e73f/1000x1000-000000-80-0-0.jpg","1140":"https://cdn-images.dzcdn.net/images/cover/940308a12e06f2b33a68efa03471d342/1000x1000-000000-80-0-0.jpg","1141":"https://cdn-images.dzcdn.net/images/cover/71c179409eba4f8130a943e96b00405a/1000x1000-000000-80-0-0.jpg","1142":"https://cdn-images.dzcdn.net/images/cover/59c2d88290a47de309b0e0269781950c/1000x1000-000000-80-0-0.jpg","1143":"https://cdn-images.dzcdn.net/images/cover/d79c9fece7e33ee990c44784af2ae3ce/1000x1000-000000-80-0-0.jpg","1144":"https://cdn-images.dzcdn.net/images/cover/60fbbb3aee076d1f391917754b889378/1000x1000-000000-80-0-0.jpg","1145":"https://cdn-images.dzcdn.net/images/cover/75194534849edb6bef542fb326f84a83/1000x1000-000000-80-0-0.jpg","1146":"https://cdn-images.dzcdn.net/images/cover/0ec476ce261af929e84b9ab46486ac31/1000x1000-000000-80-0-0.jpg","1147":"https://cdn-images.dzcdn.net/images/cover/6ae271d0583a22ff2bd9307b58cd7b95/1000x1000-000000-80-0-0.jpg","1148":"https://cdn-images.dzcdn.net/images/cover/371298a9ff55b3287f8586d8138104ec/1000x1000-000000-80-0-0.jpg","1149":"https://cdn-images.dzcdn.net/images/cover/b788aa846bc644026cd4e07d4d36492e/1000x1000-000000-80-0-0.jpg","1150":"https://cdn-images.dzcdn.net/images/cover/f6a6b3948d7f2dda47c640a6d0d2f214/1000x1000-000000-80-0-0.jpg","1151":"https://cdn-images.dzcdn.net/images/cover/500fc5aabeeec30afcad24059bc9fadf/1000x1000-000000-80-0-0.jpg","1152":"https://cdn-images.dzcdn.net/images/cover/7e006172f4fc8c63ed0d16904f56b290/1000x1000-000000-80-0-0.jpg","1153":"https://cdn-images.dzcdn.net/images/cover/44b00d0c6abff6cced3c6ea9f9caa5a1/1000x1000-000000-80-0-0.jpg","1154":"https://cdn-images.dzcdn.net/images/cover/1bb6d057fe98ba016ada4896ad09a772/1000x1000-000000-80-0-0.jpg","1155":"https://cdn-images.dzcdn.net/images/cover/35f66325cf4df1815cd9b3f795b9356b/1000x1000-000000-80-0-0.jpg","1156":"https://cdn-images.dzcdn.net/images/cover/0193ea1a1b78b13471bca7cdd88a06f3/1000x1000-000000-80-0-0.jpg","1157":"https://cdn-images.dzcdn.net/images/cover/a66aee4bb7890bcf6ca9fa305870f04e/1000x1000-000000-80-0-0.jpg","1158":"https://cdn-images.dzcdn.net/images/cover/dd0a69e7fa75060d4e27c1e9bfdbe41a/1000x1000-000000-80-0-0.jpg","1159":"https://cdn-images.dzcdn.net/images/cover/47be3894ae3c7fb4d5e86167eed8cbcd/1000x1000-000000-80-0-0.jpg","1160":"https://cdn-images.dzcdn.net/images/cover/e68252ef53f5b405606ac9029c650120/1000x1000-000000-80-0-0.jpg","1161":"https://cdn-images.dzcdn.net/images/cover/9d9707a205cb555e6584399412fb6df8/1000x1000-000000-80-0-0.jpg","1162":"https://cdn-images.dzcdn.net/images/cover/709c1d1a1f35406cf703221fd4460a4a/1000x1000-000000-80-0-0.jpg","1163":"https://cdn-images.dzcdn.net/images/cover/83767a28798410a6d60b1a9aab3098fe/1000x1000-000000-80-0-0.jpg","1164":"https://cdn-images.dzcdn.net/images/cover/0399de950e12b11af51208e98b1a3db0/1000x1000-000000-80-0-0.jpg","1165":"https://cdn-images.dzcdn.net/images/cover/0dd6b8df438145e0066b319844fd19a5/1000x1000-000000-80-0-0.jpg","1166":"https://cdn-images.dzcdn.net/images/cover/a995fe49c3f3f6934138d4df6bf8a9f2/1000x1000-000000-80-0-0.jpg","1167":"https://cdn-images.dzcdn.net/images/cover/8b575182386d97de223aecf0492a518d/1000x1000-000000-80-0-0.jpg","1168":"https://cdn-images.dzcdn.net/images/cover/9d40cacf9151bf8eb0618c3c8361894e/1000x1000-000000-80-0-0.jpg","1169":"https://cdn-images.dzcdn.net/images/cover/d8776ce20655d3d3ac31ddbba51bdfd5/1000x1000-000000-80-0-0.jpg","1170":"https://cdn-images.dzcdn.net/images/cover/89f49068ee556dc16a85e46b742b12d4/1000x1000-000000-80-0-0.jpg","1171":"https://cdn-images.dzcdn.net/images/cover/eacb2df2f49b1e67266ed70c8debd8d3/1000x1000-000000-80-0-0.jpg","1172":"https://cdn-images.dzcdn.net/images/cover/608e6114bb1e0a7f3a512538d7bd9248/1000x1000-000000-80-0-0.jpg","1173":"https://cdn-images.dzcdn.net/images/cover/f840891b70f6e240b8ecaec49346bd6a/1000x1000-000000-80-0-0.jpg","1174":"https://cdn-images.dzcdn.net/images/cover/fee4b7345f658a57a39747bf24b7466b/1000x1000-000000-80-0-0.jpg","1175":"https://cdn-images.dzcdn.net/images/cover/3205704ce0741bfd9f57f01fcc2e4c9a/1000x1000-000000-80-0-0.jpg","1176":"https://cdn-images.dzcdn.net/images/cover/dcf1796783e798bb34462017156d57c3/1000x1000-000000-80-0-0.jpg","1177":"https://cdn-images.dzcdn.net/images/cover/3f96c97eed372c68003061dd2e874277/1000x1000-000000-80-0-0.jpg","1178":"https://cdn-images.dzcdn.net/images/cover/dec5a958394715ea3ee7f2f9ce0f6528/1000x1000-000000-80-0-0.jpg","1179":"https://cdn-images.dzcdn.net/images/cover/dcb40b9f5e3d4fa8a0352c5054398709/1000x1000-000000-80-0-0.jpg","1180":"https://cdn-images.dzcdn.net/images/cover/3497a7151f794fabdc532b052f03d5ee/1000x1000-000000-80-0-0.jpg","1181":"https://cdn-images.dzcdn.net/images/cover/dec5a958394715ea3ee7f2f9ce0f6528/1000x1000-000000-80-0-0.jpg","1182":"https://cdn-images.dzcdn.net/images/cover/b2b05ff496d790a0ef6a9f8c1a3c822e/1000x1000-000000-80-0-0.jpg","1183":"https://cdn-images.dzcdn.net/images/cover/afc1539c3fe20a2fed707ba72aacbb05/1000x1000-000000-80-0-0.jpg","1184":"https://cdn-images.dzcdn.net/images/cover/c9e44eae3791dd967caedc538696887b/1000x1000-000000-80-0-0.jpg","1185":"https://cdn-images.dzcdn.net/images/cover/b6921f7748c7d3b3f9fc3e2f0ea1f7cb/1000x1000-000000-80-0-0.jpg","1186":"https://cdn-images.dzcdn.net/images/cover/acdd91f43232ba69f47fd1c9a0909c0a/1000x1000-000000-80-0-0.jpg","1187":"https://cdn-images.dzcdn.net/images/cover/00e071a1d8e65037e37e38c3ff673ef0/1000x1000-000000-80-0-0.jpg","1188":"https://cdn-images.dzcdn.net/images/cover/5259f60788a5e038121cd398a70f09af/1000x1000-000000-80-0-0.jpg","1189":"https://cdn-images.dzcdn.net/images/cover/47be3894ae3c7fb4d5e86167eed8cbcd/1000x1000-000000-80-0-0.jpg","1190":"https://cdn-images.dzcdn.net/images/cover/1dbeaeb7ea89d97adfaa6c9996247240/1000x1000-000000-80-0-0.jpg","1191":"https://cdn-images.dzcdn.net/images/cover/db6d1c772956c161dd4f88c429b1d204/1000x1000-000000-80-0-0.jpg","1192":"https://cdn-images.dzcdn.net/images/cover/c4bbec2ec423458d603486f9e594a821/1000x1000-000000-80-0-0.jpg","1193":"https://cdn-images.dzcdn.net/images/cover/4b3bc83f6667f6c88aa9ae44bb269490/1000x1000-000000-80-0-0.jpg","1194":"https://cdn-images.dzcdn.net/images/cover/1cc32699a97a4821763874c2c658b817/1000x1000-000000-80-0-0.jpg","1195":"https://cdn-images.dzcdn.net/images/cover/7e1e2f156ee027d200a2424fd3dbf776/1000x1000-000000-80-0-0.jpg","1196":"https://cdn-images.dzcdn.net/images/cover/fedc6183db2efc7d3f45a9d9f3cf5ba4/1000x1000-000000-80-0-0.jpg","1197":"https://cdn-images.dzcdn.net/images/cover/ad48e691b26fbe573903904e055ed3b5/1000x1000-000000-80-0-0.jpg","1198":"https://cdn-images.dzcdn.net/images/cover/a870df457233b5f9f960680ce48da026/1000x1000-000000-80-0-0.jpg","1199":"https://cdn-images.dzcdn.net/images/cover/0eb82206c61cd4267d64f47b5a2e85cd/1000x1000-000000-80-0-0.jpg","1200":"https://cdn-images.dzcdn.net/images/cover/0547ecfb2088443457e200b83259f680/1000x1000-000000-80-0-0.jpg","1201":"https://cdn-images.dzcdn.net/images/cover/fe6aeba2b004dda69c94b6fa413c78cd/1000x1000-000000-80-0-0.jpg","1202":"https://cdn-images.dzcdn.net/images/cover/624145e982fce80c737117d447ca1d5e/1000x1000-000000-80-0-0.jpg","1203":"https://cdn-images.dzcdn.net/images/cover/09293772ff56ebdf348f555a985db4b4/1000x1000-000000-80-0-0.jpg","1204":"https://cdn-images.dzcdn.net/images/cover/31a3acef6bb8a162959368468a2200d2/1000x1000-000000-80-0-0.jpg","1205":"https://cdn-images.dzcdn.net/images/cover/49f214abd3925e4b8a8252c7db34df22/1000x1000-000000-80-0-0.jpg","1206":"https://cdn-images.dzcdn.net/images/cover/fb4855deb874e2b325c0b129edbf4bed/1000x1000-000000-80-0-0.jpg","1207":"https://cdn-images.dzcdn.net/images/cover/e3cfefe2cfaaa840d6f5a5441231c1e0/1000x1000-000000-80-0-0.jpg","1208":"https://cdn-images.dzcdn.net/images/cover/9387f28ef9922c13860431b16114fbce/1000x1000-000000-80-0-0.jpg","1209":"https://cdn-images.dzcdn.net/images/cover/d714473a4773a38a8c579f9981d496c2/1000x1000-000000-80-0-0.jpg","1210":"https://cdn-images.dzcdn.net/images/cover/d4c48e3e2caefd5ca4dec46acbdd2d53/1000x1000-000000-80-0-0.jpg","1211":"https://cdn-images.dzcdn.net/images/cover/6f10e10d2633b2adfac62d43b125a6a7/1000x1000-000000-80-0-0.jpg","1212":"https://cdn-images.dzcdn.net/images/cover/76810ed5254e5e89af40a6ba8fa8a0c5/1000x1000-000000-80-0-0.jpg","1213":"https://cdn-images.dzcdn.net/images/cover/8668300ee6ee5226bc54cb41db47cabd/1000x1000-000000-80-0-0.jpg","1214":"https://cdn-images.dzcdn.net/images/cover/ca2ab19775070e35911ac697d11b0bc0/1000x1000-000000-80-0-0.jpg","1215":"https://cdn-images.dzcdn.net/images/cover/2b3bada468545ef00ff9b36bbbafc19b/1000x1000-000000-80-0-0.jpg","1216":"https://cdn-images.dzcdn.net/images/cover/6b70314c0e9f04cb499f77c353593f58/1000x1000-000000-80-0-0.jpg","1217":"https://cdn-images.dzcdn.net/images/cover/5bb4a999acf815a39ac7e8a1cc4211fe/1000x1000-000000-80-0-0.jpg","1218":"https://cdn-images.dzcdn.net/images/cover/e1b1174bba068b30d6613367708338ed/1000x1000-000000-80-0-0.jpg","1219":"https://cdn-images.dzcdn.net/images/cover/152dfa059e601f807a830145d3a8f9e6/1000x1000-000000-80-0-0.jpg","1220":"https://cdn-images.dzcdn.net/images/cover/91397c88e0568e329829603e9735e3ff/1000x1000-000000-80-0-0.jpg","1221":"https://upload.wikimedia.org/wikipedia/en/e/ee/Avengers_Doomsday_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1222":"https://upload.wikimedia.org/wikipedia/en/9/9d/You_Can_See_Everything_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1223":"https://upload.wikimedia.org/wikipedia/en/d/da/The_Hunger_Games_-_Sunrise_on_the_Reaping_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1224":"https://upload.wikimedia.org/wikipedia/en/d/dc/Jailer_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1225":"https://upload.wikimedia.org/wikipedia/en/7/7b/Dune_Part_Three_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1226":"https://upload.wikimedia.org/wikipedia/en/3/3b/Scene_%282026_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1227":"https://upload.wikimedia.org/wikipedia/en/4/4f/Clayface_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1228":"https://upload.wikimedia.org/wikipedia/en/9/90/The_Odyssey_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1229":"https://upload.wikimedia.org/wikipedia/en/a/aa/Wildwood_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1230":"https://upload.wikimedia.org/wikipedia/en/0/09/Godzilla_Minus_Zero_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1231":"https://upload.wikimedia.org/wikipedia/en/4/48/Ramayana_Part_1_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1232":"https://upload.wikimedia.org/wikipedia/en/3/31/Eetha_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1233":"https://upload.wikimedia.org/wikipedia/en/9/9a/Spider-Man_Brand_New_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1234":"https://upload.wikimedia.org/wikipedia/en/f/f0/Maatrubhumi_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1235":"https://upload.wikimedia.org/wikipedia/en/c/ca/Ebenezer_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1236":"https://upload.wikimedia.org/wikipedia/en/0/05/Obsession_theatrical_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1237":"https://upload.wikimedia.org/wikipedia/en/a/a3/Wicker_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1238":"https://upload.wikimedia.org/wikipedia/en/3/3a/O.M_Operation_Mole.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1239":"https://upload.wikimedia.org/wikipedia/en/4/44/Wild_Horse_Nine_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1240":"https://upload.wikimedia.org/wikipedia/en/f/f2/Primetime_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1241":"https://upload.wikimedia.org/wikipedia/en/5/5e/I_Play_Rocky_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1242":"https://upload.wikimedia.org/wikipedia/en/a/a2/The_Further_Mis-Adventures_of_Cliff_Booth_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1243":"https://upload.wikimedia.org/wikipedia/en/3/3c/Resident_Evil_2026_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1244":"https://upload.wikimedia.org/wikipedia/en/d/d4/Street_Fighter_2026_film_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1245":"https://upload.wikimedia.org/wikipedia/en/f/fd/King_%28Hindi_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1246":"https://upload.wikimedia.org/wikipedia/en/1/15/La_Bola_Negra_Teaser.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1247":"https://upload.wikimedia.org/wikipedia/en/d/d9/Drishyam-_The_Conclusion_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1248":"https://upload.wikimedia.org/wikipedia/en/7/72/The_Mosquito_Bowl_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1249":"https://upload.wikimedia.org/wikipedia/en/7/72/Hexed_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1250":"https://upload.wikimedia.org/wikipedia/en/3/3d/Backrooms_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1251":"https://upload.wikimedia.org/wikipedia/en/6/60/Verity_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1252":"https://upload.wikimedia.org/wikipedia/en/7/7e/The_End_of_Oak_Street_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1253":"https://upload.wikimedia.org/wikipedia/en/d/d6/Baththa_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1254":"https://upload.wikimedia.org/wikipedia/en/4/49/Heart_of_the_Beast_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1255":"https://upload.wikimedia.org/wikipedia/en/2/22/Dorothy_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1256":"https://upload.wikimedia.org/wikipedia/en/f/f9/The_Invite_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1257":"https://upload.wikimedia.org/wikipedia/en/7/73/Werwulf_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1258":"https://upload.wikimedia.org/wikipedia/en/1/18/Steps_2026_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1259":"https://upload.wikimedia.org/wikipedia/en/0/0e/Official_poster_for_the_Hanuman_Ansh_%282026%29_film.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1260":"https://upload.wikimedia.org/wikipedia/en/c/cf/Yeh_Prem_Mol_Liya_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1261":"https://upload.wikimedia.org/wikipedia/en/1/14/Ray_Gunn_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1262":"https://upload.wikimedia.org/wikipedia/en/d/d2/Aakasamlo_Oka_Tara.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1263":"https://upload.wikimedia.org/wikipedia/en/3/3b/Project_Hail_Mary_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1264":"https://upload.wikimedia.org/wikipedia/en/8/8a/Avengers_Endgame_Encore_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1265":"https://upload.wikimedia.org/wikipedia/en/8/82/Ranabaali_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1266":"https://upload.wikimedia.org/wikipedia/en/d/d2/Other_Mommy_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1267":"https://upload.wikimedia.org/wikipedia/en/7/7b/Digger_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1268":"https://upload.wikimedia.org/wikipedia/en/4/4d/Buddy_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1269":"https://upload.wikimedia.org/wikipedia/en/9/95/Behemoth%21_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1270":"https://upload.wikimedia.org/wikipedia/en/e/ef/Mookuthi_Amman_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1271":"https://upload.wikimedia.org/wikipedia/en/8/89/Guarding_Stars_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1272":"https://upload.wikimedia.org/wikipedia/en/e/e4/The_Cat_in_the_Hat_%282026_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1273":"https://upload.wikimedia.org/wikipedia/en/c/c3/Disclosure_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1274":"https://upload.wikimedia.org/wikipedia/en/0/08/Mr._Irrelevant_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1275":"https://upload.wikimedia.org/wikipedia/en/8/8b/The_Man_with_the_Bag_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1276":"https://upload.wikimedia.org/wikipedia/en/6/68/The_Dog_Stars_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1277":"https://upload.wikimedia.org/wikipedia/en/8/8f/Club_Kid_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1278":"https://upload.wikimedia.org/wikipedia/en/1/18/Whalefall_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1279":"https://upload.wikimedia.org/wikipedia/en/c/c8/Dhurandhar-_The_Revenge_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1280":"https://upload.wikimedia.org/wikipedia/en/d/dc/Elsinore_Theatrical_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1281":"https://upload.wikimedia.org/wikipedia/en/c/c8/Udta_Teer_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1282":"https://upload.wikimedia.org/wikipedia/en/f/f3/Madden_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1283":"https://upload.wikimedia.org/wikipedia/en/6/6d/Weapons_film_2025.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1284":"https://upload.wikimedia.org/wikipedia/en/f/f4/Gunmaaster_G9_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1285":"https://upload.wikimedia.org/wikipedia/en/0/0b/Toxic-_A_Fairy_Tale_for_Grown-Ups_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1286":"https://upload.wikimedia.org/wikipedia/en/1/1d/Jumanji_Open_World_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1287":"https://upload.wikimedia.org/wikipedia/en/f/f1/Heartland_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1288":"https://upload.wikimedia.org/wikipedia/en/e/e3/Paper_Tiger_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1289":"https://upload.wikimedia.org/wikipedia/en/f/ff/Love_of_Your_Life_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1290":"https://upload.wikimedia.org/wikipedia/en/3/39/Artificial_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1291":"https://upload.wikimedia.org/wikipedia/en/9/92/How_to_Rob_a_Bank_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1292":"https://upload.wikimedia.org/wikipedia/en/e/e0/Sense_and_Sensibility%2C_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1293":"https://upload.wikimedia.org/wikipedia/en/5/54/The_Drama_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1294":"https://upload.wikimedia.org/wikipedia/en/7/77/Klara_and_the_Sun_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1295":"https://upload.wikimedia.org/wikipedia/en/0/03/Hope_%282026_film%29_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1296":"https://upload.wikimedia.org/wikipedia/en/4/48/In_a_holidaze.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1297":"https://upload.wikimedia.org/wikipedia/en/6/6f/Breeder_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1298":"https://upload.wikimedia.org/wikipedia/en/4/40/Mirzapur_%28film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1299":"https://upload.wikimedia.org/wikipedia/en/0/03/Ali_G%2C_Who_Iz_I%3F_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1300":"https://upload.wikimedia.org/wikipedia/en/e/e1/Josephine_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1301":"https://upload.wikimedia.org/wikipedia/en/c/c0/Coyote_vs._Acme_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1302":"https://upload.wikimedia.org/wikipedia/en/c/ce/Dhurandhar_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1303":"https://upload.wikimedia.org/wikipedia/en/6/65/Forgotten_Island_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1304":"https://upload.wikimedia.org/wikipedia/en/7/7c/Daayra_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1305":"https://upload.wikimedia.org/wikipedia/en/a/a2/Violent_Night_2_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1306":"https://upload.wikimedia.org/wikipedia/en/3/33/Focker_In-Law_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1307":"https://upload.wikimedia.org/wikipedia/en/6/61/Animals_2026_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1308":"https://upload.wikimedia.org/wikipedia/en/3/37/Michael_%282026_film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1309":"https://upload.wikimedia.org/wikipedia/en/f/f2/Fjord_%282026%29_Theatrical_Release_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1310":"https://upload.wikimedia.org/wikipedia/en/a/a1/The_Social_Reckoning_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1311":"https://upload.wikimedia.org/wikipedia/en/8/86/Possible_Love_film_poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1312":"https://upload.wikimedia.org/wikipedia/en/b/bb/The_Paradise_%282026_Indian_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1313":"https://upload.wikimedia.org/wikipedia/en/c/c4/Ghost_Soldier_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1314":"https://upload.wikimedia.org/wikipedia/en/5/5d/One_Battle_After_Another.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1315":"https://upload.wikimedia.org/wikipedia/en/6/68/Tony_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1316":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/1600x960_1.jpg/960px-1600x960_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail","1317":"https://upload.wikimedia.org/wikipedia/en/f/f1/The_Vvaan_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1318":"https://upload.wikimedia.org/wikipedia/en/2/22/Vishwanath_%26_Sons_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1319":"https://upload.wikimedia.org/wikipedia/en/2/23/The_Cycle_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1320":"https://upload.wikimedia.org/wikipedia/en/a/ac/I%27m_Game_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1321":"https://upload.wikimedia.org/wikipedia/en/7/72/John_Doe_film_poster.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1322":"https://upload.wikimedia.org/wikipedia/en/d/d7/The_Uprising_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1323":"https://upload.wikimedia.org/wikipedia/en/4/47/Practical_Magic_2_%28film_poster%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1324":"https://upload.wikimedia.org/wikipedia/en/7/73/The_Debut_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1325":"https://upload.wikimedia.org/wikipedia/en/a/a5/A_Dog%27s_Perfect_Christmas_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1326":"https://upload.wikimedia.org/wikipedia/en/4/40/Bouma_Malayalam_Movie_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1327":"https://upload.wikimedia.org/wikipedia/en/4/4e/Pressure_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1328":"https://upload.wikimedia.org/wikipedia/en/e/e3/Nayyi_Navelli_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1329":"https://upload.wikimedia.org/wikipedia/en/e/eb/Bad_Apples_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1330":"https://upload.wikimedia.org/wikipedia/en/e/ef/Vrushakarma_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1331":"https://upload.wikimedia.org/wikipedia/en/3/32/By_Any_Means_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1332":"https://upload.wikimedia.org/wikipedia/en/9/93/KPDHposter.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1333":"https://upload.wikimedia.org/wikipedia/en/b/b4/Bethlehem_Kudumba_Unit_Movie_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1334":"https://upload.wikimedia.org/wikipedia/en/5/5b/Way_of_the_Warrior_Kid_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1335":"https://upload.wikimedia.org/wikipedia/en/0/08/Toy_Story_5_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1336":"https://upload.wikimedia.org/wikipedia/en/9/92/Give_Me_Some_Sugah_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1337":"https://upload.wikimedia.org/wikipedia/en/f/f1/Bad_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1338":"https://upload.wikimedia.org/wikipedia/en/6/6d/The_Death_of_Robin_Hood_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1339":"https://upload.wikimedia.org/wikipedia/en/8/83/Hokum_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1340":"https://upload.wikimedia.org/wikipedia/en/0/08/The_Angry_Birds_Movie_3_teaser_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1341":"https://upload.wikimedia.org/wikipedia/en/5/5c/Insidious-out-of-the-further-poster.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1342":"https://upload.wikimedia.org/wikipedia/en/a/a0/Prahaar-_The_Untold_Story_of_Ujjwal_Nikam_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1343":"https://upload.wikimedia.org/wikipedia/en/0/08/DrummerBoy.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1344":"https://upload.wikimedia.org/wikipedia/en/5/58/Supergirl_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1345":"https://upload.wikimedia.org/wikipedia/en/b/ba/Marty_Supreme_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1346":"https://upload.wikimedia.org/wikipedia/en/e/e0/Jimmy_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1347":"https://upload.wikimedia.org/wikipedia/en/8/8f/The_Sheep_Detectives_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1348":"https://upload.wikimedia.org/wikipedia/en/0/09/Masters_of_the_Universe_2026_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1349":"https://upload.wikimedia.org/wikipedia/en/a/aa/Clashing_Through_the_Snow_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1350":"https://upload.wikimedia.org/wikipedia/en/a/a3/Your_Mother_Your_Mother_Your_Mother_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1351":"https://upload.wikimedia.org/wikipedia/en/a/a0/Karuppu_film_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1352":"https://upload.wikimedia.org/wikipedia/en/f/fb/Confession_%282026_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1353":"https://upload.wikimedia.org/wikipedia/en/b/b0/Teenage_Sex_and_Death_at_Camp_Miasma_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1354":"https://upload.wikimedia.org/wikipedia/en/0/03/NAZA_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1355":"https://upload.wikimedia.org/wikipedia/en/9/95/Avatar_Fire_and_Ash_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1356":"https://upload.wikimedia.org/wikipedia/en/3/34/Immortal_2026_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1357":"https://upload.wikimedia.org/wikipedia/en/9/9b/418_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1358":"https://upload.wikimedia.org/wikipedia/en/a/a4/Evil_Dead_Burn_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1359":"https://upload.wikimedia.org/wikipedia/en/c/cd/The_Only_Living_Pickpocket_in_New_York_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1360":"https://upload.wikimedia.org/wikipedia/en/7/73/Fatherland_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1361":"https://upload.wikimedia.org/wikipedia/en/6/64/Tenzing_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1362":"https://upload.wikimedia.org/wikipedia/en/c/c2/Scream_7_%28poster%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1363":"https://upload.wikimedia.org/wikipedia/en/a/a3/Remain_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1364":"https://upload.wikimedia.org/wikipedia/en/b/b8/28_Years_Later%2C_The_Bone_Temple_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1365":"https://upload.wikimedia.org/wikipedia/en/9/90/BatmanKnightfallTrilogyLogo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1366":"https://upload.wikimedia.org/wikipedia/en/b/bf/The_Super_Mario_Galaxy_Movie_poster.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1367":"https://upload.wikimedia.org/wikipedia/en/a/a7/Train_%282026_film%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1368":"https://upload.wikimedia.org/wikipedia/en/2/2c/Vibe_%28film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1369":"https://upload.wikimedia.org/wikipedia/en/8/8b/Proxies_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1370":"https://upload.wikimedia.org/wikipedia/en/c/c1/Moana_%282026_film%29_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled","1371":"https://static.tvmaze.com/uploads/images/original_untouched/631/1579100.jpg","1372":"https://static.tvmaze.com/uploads/images/original_untouched/576/1441465.jpg","1373":"https://static.tvmaze.com/uploads/images/original_untouched/643/1609685.jpg","1374":"https://static.tvmaze.com/uploads/images/original_untouched/538/1346137.jpg","1375":"https://static.tvmaze.com/uploads/images/original_untouched/625/1563985.jpg","1376":"https://static.tvmaze.com/uploads/images/original_untouched/595/1489375.jpg","1377":"https://static.tvmaze.com/uploads/images/original_untouched/571/1429206.jpg","1378":"https://static.tvmaze.com/uploads/images/original_untouched/615/1537678.jpg","1379":"https://static.tvmaze.com/uploads/images/original_untouched/606/1516776.jpg","1380":"https://static.tvmaze.com/uploads/images/original_untouched/628/1571939.jpg","1381":"https://static.tvmaze.com/uploads/images/original_untouched/649/1623432.jpg","1382":"https://static.tvmaze.com/uploads/images/original_untouched/560/1400108.jpg","1383":"https://static.tvmaze.com/uploads/images/original_untouched/522/1307305.jpg","1384":"https://static.tvmaze.com/uploads/images/original_untouched/540/1351739.jpg","1385":"https://static.tvmaze.com/uploads/images/original_untouched/577/1443502.jpg","1386":"https://static.tvmaze.com/uploads/images/original_untouched/564/1410392.jpg","1387":"https://static.tvmaze.com/uploads/images/original_untouched/566/1416131.jpg","1388":"https://static.tvmaze.com/uploads/images/original_untouched/610/1525084.jpg","1390":"https://static.tvmaze.com/uploads/images/original_untouched/616/1540073.jpg","1391":"https://static.tvmaze.com/uploads/images/original_untouched/565/1413769.jpg","1392":"https://static.tvmaze.com/uploads/images/original_untouched/585/1464527.jpg","1393":"https://static.tvmaze.com/uploads/images/original_untouched/648/1620424.jpg","1394":"https://static.tvmaze.com/uploads/images/original_untouched/541/1354530.jpg","1395":"https://static.tvmaze.com/uploads/images/original_untouched/532/1331005.jpg","1396":"https://static.tvmaze.com/uploads/images/original_untouched/571/1429745.jpg","1397":"https://static.tvmaze.com/uploads/images/original_untouched/598/1495771.jpg","1398":"https://static.tvmaze.com/uploads/images/original_untouched/581/1454779.jpg","1399":"https://static.tvmaze.com/uploads/images/original_untouched/626/1565727.jpg","1400":"https://static.tvmaze.com/uploads/images/original_untouched/641/1604671.jpg","1401":"https://static.tvmaze.com/uploads/images/original_untouched/569/1424742.jpg","1402":"https://static.tvmaze.com/uploads/images/original_untouched/626/1565897.jpg","1403":"https://static.tvmaze.com/uploads/images/original_untouched/558/1395002.jpg","1404":"https://static.tvmaze.com/uploads/images/original_untouched/626/1566546.jpg","1405":"https://static.tvmaze.com/uploads/images/original_untouched/556/1392080.jpg","1406":"https://static.tvmaze.com/uploads/images/original_untouched/627/1569777.jpg","1407":"https://static.tvmaze.com/uploads/images/original_untouched/563/1407927.jpg","1408":"https://static.tvmaze.com/uploads/images/original_untouched/568/1422380.jpg","1409":"https://static.tvmaze.com/uploads/images/original_untouched/571/1427535.jpg","1410":"https://static.tvmaze.com/uploads/images/original_untouched/612/1532216.jpg","1411":"https://static.tvmaze.com/uploads/images/original_untouched/608/1522151.jpg","1412":"https://static.tvmaze.com/uploads/images/original_untouched/552/1382447.jpg","1413":"https://static.tvmaze.com/uploads/images/original_untouched/623/1559541.jpg","1414":"https://static.tvmaze.com/uploads/images/original_untouched/580/1452461.jpg","1415":"https://static.tvmaze.com/uploads/images/original_untouched/516/1291950.jpg","1416":"https://static.tvmaze.com/uploads/images/original_untouched/619/1549194.jpg","1417":"https://static.tvmaze.com/uploads/images/original_untouched/532/1330402.jpg","1418":"https://static.tvmaze.com/uploads/images/original_untouched/532/1330111.jpg","1419":"https://static.tvmaze.com/uploads/images/original_untouched/555/1388722.jpg","1420":"https://static.tvmaze.com/uploads/images/original_untouched/540/1352268.jpg","1421":"https://static.tvmaze.com/uploads/images/original_untouched/631/1579187.jpg","1422":"https://static.tvmaze.com/uploads/images/original_untouched/566/1416522.jpg","1423":"https://static.tvmaze.com/uploads/images/original_untouched/643/1609354.jpg","1424":"https://static.tvmaze.com/uploads/images/original_untouched/595/1489332.jpg","1425":"https://static.tvmaze.com/uploads/images/original_untouched/592/1481086.jpg","1426":"https://static.tvmaze.com/uploads/images/original_untouched/596/1491030.jpg","1427":"https://static.tvmaze.com/uploads/images/original_untouched/620/1551556.jpg","1428":"https://static.tvmaze.com/uploads/images/original_untouched/607/1518036.jpg","1429":"https://static.tvmaze.com/uploads/images/original_untouched/568/1421214.jpg","1430":"https://static.tvmaze.com/uploads/images/original_untouched/529/1324657.jpg","1431":"https://static.tvmaze.com/uploads/images/original_untouched/539/1347795.jpg","1432":"https://static.tvmaze.com/uploads/images/original_untouched/567/1418325.jpg","1433":"https://static.tvmaze.com/uploads/images/original_untouched/544/1361707.jpg","1434":"https://static.tvmaze.com/uploads/images/original_untouched/570/1425636.jpg","1435":"https://static.tvmaze.com/uploads/images/original_untouched/531/1329436.jpg","1436":"https://static.tvmaze.com/uploads/images/original_untouched/558/1395109.jpg","1437":"https://static.tvmaze.com/uploads/images/original_untouched/582/1455877.jpg","1438":"https://static.tvmaze.com/uploads/images/original_untouched/557/1392509.jpg","1439":"https://static.tvmaze.com/uploads/images/original_untouched/557/1394180.jpg","1440":"https://static.tvmaze.com/uploads/images/original_untouched/625/1563140.jpg","1441":"https://static.tvmaze.com/uploads/images/original_untouched/620/1551213.jpg","1442":"https://static.tvmaze.com/uploads/images/original_untouched/616/1541753.jpg","1443":"https://static.tvmaze.com/uploads/images/original_untouched/644/1611239.jpg","1444":"https://static.tvmaze.com/uploads/images/original_untouched/632/1582262.jpg","1445":"https://static.tvmaze.com/uploads/images/original_untouched/523/1309660.jpg","1446":"https://static.tvmaze.com/uploads/images/original_untouched/598/1495158.jpg","1447":"https://static.tvmaze.com/uploads/images/original_untouched/632/1581532.jpg","1448":"https://static.tvmaze.com/uploads/images/original_untouched/601/1503885.jpg","1449":"https://static.tvmaze.com/uploads/images/original_untouched/624/1561696.jpg","1450":"https://static.tvmaze.com/uploads/images/original_untouched/519/1298754.jpg","1451":"https://static.tvmaze.com/uploads/images/original_untouched/542/1357365.jpg","1452":"https://static.tvmaze.com/uploads/images/original_untouched/608/1520618.jpg","1453":"https://static.tvmaze.com/uploads/images/original_untouched/569/1424812.jpg","1454":"https://static.tvmaze.com/uploads/images/original_untouched/526/1317110.jpg","1455":"https://static.tvmaze.com/uploads/images/original_untouched/530/1326817.jpg","1456":"https://static.tvmaze.com/uploads/images/original_untouched/585/1462874.jpg","1457":"https://static.tvmaze.com/uploads/images/original_untouched/623/1559488.jpg","1458":"https://static.tvmaze.com/uploads/images/original_untouched/535/1338826.jpg","1459":"https://static.tvmaze.com/uploads/images/original_untouched/594/1487292.jpg","1460":"https://static.tvmaze.com/uploads/images/original_untouched/650/1625103.jpg","1461":"https://static.tvmaze.com/uploads/images/original_untouched/546/1365579.jpg","1462":"https://static.tvmaze.com/uploads/images/original_untouched/571/1429101.jpg","1463":"https://static.tvmaze.com/uploads/images/original_untouched/553/1383106.jpg","1464":"https://static.tvmaze.com/uploads/images/original_untouched/568/1421461.jpg","1465":"https://static.tvmaze.com/uploads/images/original_untouched/613/1532901.jpg","1466":"https://static.tvmaze.com/uploads/images/original_untouched/579/1448137.jpg","1467":"https://static.tvmaze.com/uploads/images/original_untouched/595/1488854.jpg","1468":"https://static.tvmaze.com/uploads/images/original_untouched/576/1441512.jpg","1469":"https://static.tvmaze.com/uploads/images/original_untouched/581/1454948.jpg","1470":"https://static.tvmaze.com/uploads/images/original_untouched/604/1510931.jpg","1471":"https://static.tvmaze.com/uploads/images/original_untouched/585/1463471.jpg","1472":"https://static.tvmaze.com/uploads/images/original_untouched/557/1394493.jpg","1473":"https://static.tvmaze.com/uploads/images/original_untouched/521/1303825.jpg","1474":"https://static.tvmaze.com/uploads/images/original_untouched/522/1305744.jpg","1475":"https://static.tvmaze.com/uploads/images/original_untouched/626/1567247.jpg","1476":"https://static.tvmaze.com/uploads/images/original_untouched/551/1379250.jpg","1477":"https://static.tvmaze.com/uploads/images/original_untouched/624/1560436.jpg","1478":"https://static.tvmaze.com/uploads/images/original_untouched/590/1475451.jpg","1479":"https://static.tvmaze.com/uploads/images/original_untouched/547/1369888.jpg","1480":"https://static.tvmaze.com/uploads/images/original_untouched/607/1517773.jpg"};
const NOPIC = new Set([348, 376, 378, 399, 408, 28, 29, 30, 31, 32, 33, 34, 36, 37, 38, 40, 42, 43, 44, 46, 47, 48, 50, 51, 53, 54, 55, 56, 58, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 104, 113, 160, 165, 173, 203, 422, 875, 19, 21, 557, 575, 577, 594, 595, 599, 600, 601, 602, 603, 604, 606, 607, 608, 610, 611, 612, 614, 615, 616, 617, 618, 619, 620, 621, 622, 623, 625, 626, 627, 628, 629, 630, 631, 632, 633, 634, 635, 636, 637, 638, 639, 640, 641, 642, 644, 645, 646, 647, 650, 651, 652, 653, 654, 655, 656, 657, 658, 659, 660, 661, 662, 663, 664, 665, 666, 668, 669, 670, 671, 672, 673, 677, 678, 679, 680, 681, 682, 688, 690, 713, 721, 723, 724, 725, 726, 728, 730, 732, 733, 735, 736, 737, 738, 739, 740, 741, 742, 743, 744, 745, 746, 747, 748, 749, 750, 751, 752, 753, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 770, 771, 772, 773, 776, 779, 782, 783, 784, 785, 787, 788, 793, 796, 797, 798, 799, 800, 802, 803, 804, 805, 807, 808, 810, 811, 812, 813, 814, 816, 818, 819, 820, 821, 826, 827, 828, 830, 832, 833, 834, 835, 837, 839, 840, 841, 842, 844, 849, 850, 851, 512, 521, 534, 540, 928, 939, 940, 941, 942, 943, 944, 945, 946, 947, 948, 949, 950, 951, 952, 953, 954, 955, 956, 957, 958, 959, 960, 961, 962, 963, 964, 965, 966, 967, 968, 969, 970, 971, 972, 973, 974, 975, 976, 977]);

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
    const w = (W[S.r[id]] || 0) * (1);
    x.g.forEach(g => add(g, w));
  }
  return p;
}
const fresh = (x, kind) => (kind === 'M' && x.y >= 2024) ? 1 : (x.id >= 100000 ? 0.5 : 0);
let why = (x, p) => {
  const t = x.g.filter(g => p[g] > 0).sort((a, b) => p[b] - p[a]).slice(0, 2);
  if (!t.length) return '';
  return 'Porque tiras hacia ' + esc(t.join(' y ')) + '.';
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
const artUrl = x => hd(x.id < C.length ? (COVERS[x.id] || null) : (S.img[x.id] || null));

async function cover(x) {
  if (x.id < C.length) return COVERS[x.id] || null;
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
    if (Number(id) < C.length || S.img[id] || noCover.has(id)) continue;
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
const art = x => {
  const u = artUrl(x);
  return '<div class="art' + (x.k === 'M' || x.k === 'P' ? ' sq' : '') + '" data-c="' + Number(x.id) + '" style="background:linear-gradient(165deg,' + COL[x.id % 5] + ',#111118)">' + (u ? imgTag(u, x) : esc(x.t)) + '</div>';
};
/* el marco toma la forma de la foto: nada de recortar la imagen para llenar el hueco */
function fitArts() {
  document.querySelectorAll('.art img').forEach(img => {
    const apply = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      if (!w || !h) return;
      const box = img.parentElement;
      if (!box) return;
      box.style.aspectRatio = (w / h);
      box.style.minHeight = '0';
      img.style.objectFit = 'contain';
      img.style.background = '#111118';
    };
    if (img.complete && img.naturalWidth) apply();
    else img.addEventListener('load', apply, {once: true});
  });
}
const ACTIONS = [['love','Me encanta'],['like','Me gusta'],['no','No me interesa'],['seen','Ya lo conozco'],['hide','Menos así'],['save','']];
const card = x => '<article class="pc"><button class="open" data-open="' + Number(x.id) + '">' + art(x) + '<b>' + esc(name(x)) + '</b><small>' + esc(by(x) || kindName(x.k)) + ' · ' + Number(x.y) + (S.r[x.id] === 'love' ? ' · ♥' : '') + '</small></button></article>';
/* la frase solo se pinta si no esta ya en una ficha vecina: nada de repetir en pantalla */
function withWhy(list, p) {
  const recent = [];
  return list.map(x => {
    const w = why(x, p);
    const dup = !!w && recent.indexOf(w) >= 0;
    recent.push(dup ? '' : (w || ''));
    if (recent.length > 6) recent.shift();
    return card(x, p, dup ? '' : w);
  }).join('');
}
const grid = (l, p) => l.length ? '<div class="grid">' + withWhy(l, p) + '</div>' : '<p>Aquí no hay nada todavía.</p>';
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
      return l.length ? '<h2>' + KIND[k] + '</h2><div class="grid">' + withWhy(l, p) + '</div>' : '';
    }).join('');
    const surprisePool = ofKind(S.k);
    const sx = surprisePool[spin % (surprisePool.length || 1)];
    h = '<h1>Descubre lo próximo que te va a encantar.</h1>' + chips() +
      (d ? '<h2>¿Cuál te llama más?</h2><div class="duel">' + d.map(x => {
        const on = pick === x.id;
        return '<button data-duel="' + Number(x.id) + '" class="' + (on ? 'sel' : (pick != null ? 'dim' : '')) + '">' + art(x) +
          '<span class="cap">' + esc(x.t) + '</span>' +
          (on ? '<span class="confirm"><span class="cf ok" data-ok="1" role="button" aria-label="Confirmar">✓</span><span class="cf no" data-no="1" role="button" aria-label="Deshacer">✗</span></span>' : '') +
          '</button>';
      }).join('') + '</div>' + (pick == null ? '<p><button data-duel="no">Ninguno</button></p>' : '') : '') +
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
      '<h2>Letterboxd</h2>' +
      '<label class="field">Tu usuario de Letterboxd<br><input id="lbu" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="tu usuario" value="' + esc(S.keys.lb || '') + '"></label>' +
      '<button data-lb>Importar Letterboxd</button>' +
      '<p class="hint">O sube el ratings.csv de tu <a href="https://letterboxd.com/settings/data/" target="_blank" rel="noopener noreferrer">exportación</a>.</p>' +
      '<input type="file" id="csv" accept=".csv,text/csv">' +
      '<h2>Spotify</h2>' +
      '<label class="field">Enlace de una playlist pública (tu Top del año sirve)<br><input id="spu" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="https://open.spotify.com/playlist/…" value="' + esc(S.keys.spl || '') + '"></label>' +
      '<button data-sp>Importar Spotify</button>' +
      '<h2>YouTube</h2>' +
      '<label class="field">Enlace de tu canal o de una playlist pública<br><input id="ytu" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="https://www.youtube.com/@tuusuario" value="' + esc(S.keys.ytl || '') + '"></label>' +
      '<button data-yt>Importar YouTube</button>' +
      '<p class="hint">Si tu enlace es /@usuario: en YouTube abre tu canal, Compartir, Copiar enlace. Si empieza por /channel/UC… vale tal cual; si no, pega una playlist pública.</p>' +
      '<h2>Contenido automático</h2><p class="hint">Se renueva solo cada día. Con una clave gratuita de TMDB también llegan películas.</p>' + field('tmdb', 'Clave API de TMDB') + '<button data-new>Buscar contenido nuevo</button>' +
      '<h2>Tus datos</h2><button data-off>Borrar lo importado</button>';
  }

  document.getElementById('view').innerHTML = h;
  observeCovers();
  fitArts();
}

/* ---------- importadores ---------- */
const FILM_TABLE = [[/indie|alternative|sad|emo|shoegaze/,'melancolía'],[/hip hop|rap|punk|polít|politi|news|noticias/,'política'],[/jazz|classical|ambient|lofi|relax/,'calma'],[/flamenco|folk|tradici/,'tradición'],[/psych|space|science|ciencia/,'asombro'],[/experimental|art /,'poco convencional'],[/electro|techno|tech|tecnolog/,'tecnología'],[/comedy|comedia|humor/,'humor negro'],[/crime|crimen|misterio/,'crimen'],[/document|investig|history|historia/,'investigación'],[/philosoph|filosof/,'filosofía']];

const MUSIC_TABLE = [[/hip-hop|hip hop|rap\b|trap|drill/,'clase social'],[/latin|reggaeton|urbano|bachata|salsa|cumbia/,'arte'],[/flamenco|rumba/,'tradición'],[/alternative|indie|shoegaze|emo\b/,'melancolía'],[/rock|metal|punk/,'arte'],[/electronic|dance|techno|house|edm|ambient/,'tecnología'],[/jazz|blues|soul|funk/,'calma'],[/classical|orchestral|opera/,'calma'],[/folk|country|singer|songwriter|acoustic/,'tradición'],[/pop\b|pop /,'intimidad'],[/r&b|rnb/,'intimidad'],[/soundtrack|score/,'arte']];
const tagsFrom = (texts, table, def) => {
  const blob = texts.join(' ').toLowerCase(); const out = [];
  for (const [r, g] of table) if (r.test(blob) && !out.includes(g)) out.push(g);
  if (!out.length) def.forEach(g => out.push(g));
  return out.slice(0, 4);
};
const norm = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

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

/* ---------- leer fuera de casa: sin pedirle a nadie que cree una app ---------- */
const MI_PROXY = 'https://menda-proxy.ingeniomundial01.workers.dev'; // pega aquí la URL de tu Worker: 'https://xxx.workers.dev'
const PROXIES = [
  ...(MI_PROXY ? [u => MI_PROXY + '/?url=' + E(u)] : []),
  u => 'https://api.allorigins.win/raw?url=' + E(u) + '&_=' + Date.now(),
  u => 'https://api.codetabs.com/v1/proxy?quest=' + E(u) + '&_=' + Date.now(),
  u => 'https://thingproxy.freeboard.io/fetch/' + u,
  u => 'https://proxy.corsfix.com/?' + u,
  u => 'https://cors.eu.org/' + u
];
const wait = ms => new Promise(r => setTimeout(r, ms));
async function once(url, ms) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try { return await fetch(url, {signal: c.signal}); }
  finally { clearTimeout(t); }
}
const okText = (t, allowHtml) => !!t && t.length > 120 && (allowHtml || !/^\s*<(!doctype|html)/i.test(t));
async function fetchText(url, allowHtml) {
  const attempt = async p => {
    const r = await once(p(url), 25000);
    if (!r.ok) throw Error('status ' + r.status);
    const t = await r.text();
    if (!okText(t, allowHtml)) throw Error('cuerpo raro');
    return t;
  };
  for (let round = 0; round < 2; round++) {
    try { return await Promise.any(PROXIES.map(attempt)); } catch (e) {}
  }
  throw Error('no he podido llegar');
}
function progress(msg) {
  note = msg; const st = document.querySelector('[role=status]'); if (st) st.textContent = msg;
}
/* elige la valoracion a partir de la nota (0,5 a 5) */
const ratingOf = r => r >= 4.5 ? 'love' : r >= 3.5 ? 'like' : r >= 2.5 ? 'seen' : 'no';

async function importLetterboxd(user) {
  const u = String(user || '').trim().replace(/^@/, '').replace(/\/+$/, '').split('/').pop();
  if (!u) return fail('Escribe tu usuario de Letterboxd.');
  S.keys.lb = u; save();
  progress('Leyendo Letterboxd…');
  const feeds = ['/rss/', '/films/rss/', '/films/diary/rss/'];
  const got = await Promise.allSettled(feeds.map(f => fetchText('https://letterboxd.com/' + encodeURIComponent(u) + f)));
  let items = [];
  let ok = false;
  for (const r of got) {
    if (r.status !== 'fulfilled') continue;
    const doc = new DOMParser().parseFromString(r.value, 'text/xml');
    const its = Array.from(doc.getElementsByTagName('item'));
    if (its.length) { ok = true; items = items.concat(its); }
  }
  if (!ok) return fail('No he podido leer Letterboxd para «' + u + '». Revisa el usuario o sube tu ratings.csv.');
  const seenIds = new Set();
  items = items.filter(it => { const g = it.getElementsByTagName('guid')[0]; const k = g ? g.textContent : Math.random(); if (seenIds.has(k)) return false; seenIds.add(k); return true; });
  let done = 0, seen = 0;
  const miss = [];
  for (const it of items) {
    const pick = tag => {
      const n = it.getElementsByTagNameNS('*', tag)[0];
      return n ? n.textContent.trim() : '';
    };
    const title = pick('filmTitle'), year = parseInt(pick('filmYear'), 10);
    const r = parseFloat(pick('memberRating')), like = pick('memberLike') === 'Yes';
    if (!title) continue;
    seen++;
    const x = await resolveFilm(title, year);
    rateImported(x, like ? 'love' : (isFinite(r) ? ratingOf(r) : 'seen'));
    done++;
  }
  S.sig.Letterboxd = {intimidad: 1, identidad: 1};
  save();
  note = 'Letterboxd (' + u + '): ' + seen + ' películas leídas, ' + done + ' valoradas en el catálogo' +
    (miss.length ? '. ' + miss.length + ' no están en el catálogo todavía (p. ej. ' + miss.slice(0, 3).join(', ') + ').' : '.');
  view = 'Conexiones'; render();
}

async function importSpotify(link) {
  const m = String(link || '').match(/(?:playlist|album|track)[\/:]([A-Za-z0-9]{16,})/);
  if (!m) return fail('Pega el enlace de una playlist pública de Spotify.');
  S.keys.spl = link; save();
  S.day = '';
  progress('Leyendo la playlist…');
  let html;
  try { html = await fetchText('https://open.spotify.com/embed/playlist/' + m[1], true); }
  catch (e) { return fail('No he podido abrir esa playlist. Comprueba que es pública.'); }
  const nd = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  let list = [];
  if (nd) {
    try {
      const data = JSON.parse(nd[1]);
      const ent = data.props.pageProps.state.data.entity;
      list = (ent.trackList || []).map(t => ({title: t.title, artists: String(t.subtitle || '').split(',').map(x => x.trim()).filter(Boolean)}));
    } catch (e) {}
  }
  if (!list.length) {
    const re = /"title":"([^"]{2,80})","subtitle":"([^"]{2,80})"/g;
    let mm; while ((mm = re.exec(html))) list.push({title: mm[1], artists: mm[2].split(',').map(x => x.trim())});
  }
  if (!list.length) return fail('Esa playlist no tiene canciones que pueda leer.');
  const artists = [...new Set(list.flatMap(t => t.artists))].slice(0, 40);
  S.artists = artists; save(); setTimeout(discover, 8000);
  progress('Playlist leída: ' + list.length + ' canciones, ' + artists.length + ' artistas. Buscando su estilo…');
  const counts = {};
  for (const a of artists) {
    try {
      const d = await J('https://itunes.apple.com/search?term=' + E(a) + '&entity=musicArtist&limit=1');
      const g = d.results && d.results[0] && d.results[0].primaryGenreName;
      if (g) { const tags = tagsFrom([g], MUSIC_TABLE, []); tags.forEach(t => counts[t] = (counts[t] || 0) + 1); }
    } catch (e) {}
    await wait(180);
  }
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  S.sig.Spotify = {};
  const mx = Math.max(1, ...top.map(t => t[1]));
  top.forEach(([g, n]) => { S.sig.Spotify[g] = +(3 * n / mx).toFixed(1); });
  save();
  note = 'Spotify: ' + list.length + ' canciones, ' + artists.length + ' artistas. Estilos que más pesan: ' +
    (top.length ? top.slice(0, 4).map(t => esc(t[0])).join(', ') : 'sin datos') + '.';
  view = 'Conexiones'; render();
}

async function importYouTube(link) {
  const raw = String(link || '').trim();
  let feed = '';
  const pl = raw.match(/[?&]list=([A-Za-z0-9_-]{10,})/);
  const ch = raw.match(/channel\/(UC[A-Za-z0-9_-]{10,})/);
  const handle = raw.match(/@([A-Za-z0-9._-]{2,})/);
  if (pl) feed = 'https://www.youtube.com/feeds/videos.xml?playlist_id=' + pl[1];
  else if (ch) feed = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + ch[1];
  else if (handle) {
    try {
      const page = await fetchText('https://www.youtube.com/@' + handle[1], true);
      const id = page.match(/"(?:externalId|channelId|browseId)":"(UC[A-Za-z0-9_-]{22})"/) || page.match(/(UC[A-Za-z0-9_-]{22})/);
      if (id) feed = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + id[1];
    } catch (e) {}
  }
  if (!feed) return fail('Ese enlace no se puede leer sin clave de API. Pega el del canal con /channel/UC… (YouTube: tu canal, Compartir, Copiar enlace) o una playlist pública.');
  S.keys.ytl = raw; save();
  progress('Leyendo YouTube…');
  let txt;
  try { txt = await fetchText(feed); }
  catch (e) { return fail('No he podido leer ese canal o playlist. Comprueba que es público.'); }
  const doc = new DOMParser().parseFromString(txt, 'text/xml');
  const titles = Array.from(doc.getElementsByTagName('title')).map(t => t.textContent).filter(Boolean).slice(1);
  if (!titles.length) return fail('Ese canal no tiene vídeos públicos que pueda leer.');
  const counts = {};
  titles.forEach(t => tagsFrom([t], FILM_TABLE, []).forEach(g => counts[g] = (counts[g] || 0) + 1));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  S.sig.YouTube = {};
  const mx = Math.max(1, ...top.map(t => t[1]));
  top.forEach(([g, n]) => { S.sig.YouTube[g] = +(3 * n / mx).toFixed(1); });
  save();
  note = 'YouTube: ' + titles.length + ' vídeos leídos. Temas que más pesan: ' +
    (top.length ? top.map(t => esc(t[0])).join(', ') : 'sin datos') + '.';
  view = 'Conexiones'; render();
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
  const list = rows.filter(c => c.length > r).slice(-2000);
  const thisYear = new Date().getFullYear();
  let done = 0, lookups = 0;
  for (const [i, c] of list.entries()) {
    const name = clean(c[n]), year = parseInt(clean(c[y]), 10), rating = parseFloat(clean(c[r]));
    if (!name || !(year >= 1880 && year <= thisYear + 2) || !isFinite(rating)) continue;
    rateImported(await resolveFilm(name, year), ratingOf(rating));
    done++;
    if (i % 10 === 0) {
      const st = document.querySelector('[role=status]');
      if (st) st.textContent = 'Importando ' + (i + 1) + ' de ' + list.length + '…';
    }
  }
  save(); fail('Letterboxd: ' + done + ' películas importadas de ' + list.length + '.');
}

/* ---------- eventos ---------- */
let view = 'Inicio', note = '', q = '', spin = 0, pick = null;

document.addEventListener('click', e => {
  const cf = e.target.closest('.cf');
  if (cf) {
    if (cf.dataset.ok && pick != null) { S.r[pick] = 'like'; S.duel++; }
    pick = null; save(); render(); return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('restart' in d) return;
  if ('lb' in d) { const v = (document.getElementById('lbu') || {}).value || S.keys.lb; return importLetterboxd(v); }
  if ('sp' in d) { const v = (document.getElementById('spu') || {}).value || S.keys.spl; return importSpotify(v); }
  if ('yt' in d) { const v = (document.getElementById('ytu') || {}).value || S.keys.ytl; return importYouTube(v); }
  if ('v' in d) { view = d.v; S.page = 0; }
  if ('k' in d) { S.k = d.k; S.page = 0; }
  if ('more' in d) S.page = (S.page || 0) + 1;
  if ('spin' in d) spin++;
  if (d.a) {
    const id = +d.id;
    if (d.a === 'save') S.saved = S.saved.includes(id) ? S.saved.filter(i => i != id) : S.saved.concat(id);
    else if (d.a === 'seen') { S.known = S.known || {}; if (S.known[id]) delete S.known[id]; else S.known[id] = 1; }
    else if (S.r[id] === d.a) delete S.r[id];
    else S.r[id] = d.a;
  }
  if (d.duel) {
    if (d.duel === 'no') { S.duel++; pick = null; }
    else pick = (+d.duel === pick) ? pick : +d.duel;
    if (pick != null) setTimeout(() => { const el = document.querySelector('.duel button.sel'); if (el) el.scrollIntoView({block: 'center', behavior: 'smooth'}); }, 60);
  }
  if (d.adj) S.adj[d.adj] = (+S.adj[d.adj] || 0) + (+d.d);
  if ('off' in d) {
    if (b.textContent !== 'Pulsa otra vez') return (b.textContent = 'Pulsa otra vez');
    S = {...S, known:{}, r:{}, sig:{}, extra:[], saved:[], adj:{}, img:{}, duel:0};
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


/* ---------- contenido automático ---------- */
function newId() { return S.extra.reduce((m, x) => Math.max(m, x.id), 99999) + 1; }
S.extra = S.extra.filter(x => x.id >= 100000);
const AUTO_TAGS = [[/drama/i,'intimidad'],[/comed|humor/i,'humor negro'],[/crime|crimen/i,'crimen'],[/thriller|horror|suspense/i,'tensión'],[/myster|misterio/i,'misterio'],[/scien|tecnol|technolog/i,'tecnología'],[/fantasy|adventure|nature/i,'asombro'],[/famil/i,'familia'],[/histor/i,'tradición'],[/politi|news|noticias/i,'política'],[/philosoph|filosof/i,'filosofía'],[/society|social|sociedad/i,'conducta humana'],[/document|true/i,'investigación'],[/hip.hop|rap/i,'clase social'],[/jazz|clásica|classical/i,'calma'],[/altern|indie/i,'melancolía'],[/pop|r&b/i,'intimidad'],[/flamenco|latin|urbano/i,'arte']];
const autoTags = t => { const g = AUTO_TAGS.filter(a => a[0].test(t)).map(a => a[1]).slice(0, 4); return g.length ? g : ['identidad']; };
function add(k, t, y, genres, img) {
  if (!t || !img || all().some(x => x.k === k && norm(x.t) === norm(t))) return;
  const id = newId();
  S.extra.push({id, k, t: clean(t), y: y || new Date().getFullYear(), g: autoTags(genres)});
  S.img[id] = img;
}
/* ---------- interfaz nueva ---------- */
const sheet = document.body.appendChild(document.createElement('dialog'));
let openId = null;
const shelf = (title, list) => list.length ? '<h2>' + title + '</h2><div class="shelf">' + list.map(x => card(x)).join('') + '</div>' : '';
const baseRender = render;
render = function () {
  baseRender();
  if (view === 'Explorar') document.getElementById('q').insertAdjacentHTML('afterend', ' <button data-web>Buscar en internet</button>');
  if (view !== 'Inicio') return;
  const p = profile(S.k), list = ranked(S.k, p), top = list.slice(0, 20), hero = dailyPick(top);
  const duel = document.querySelector('.duel');
  const keepDuel = duel && Object.keys(S.r).length < 10 ? '<h2>¿Cuál te llama más?</h2>' + duel.outerHTML + (pick == null ? '<p><button data-duel="no">Ninguno</button></p>' : '') : '';
  let h = chips();
  if (hero) h += '<section class="hero">' + art(hero) + '<div><small>Hoy para ti · ' + esc(kindName(hero.k)) + '</small><h1>' + esc(name(hero)) + '</h1><p>' + esc(why(hero, p)) + '</p><button class="main" data-open="' + Number(hero.id) + '">Ver ficha</button> <button data-surprise>Sorpréndeme</button>' + feedback(hero) + '</div></section>';
  h += keepDuel;
  h += shelf('Recomendado', list.filter(x => x !== hero).slice(0, 14));
  h += shelf('Recién llegado', list.filter(x => x.id >= 100000).slice(-14).reverse());
  if (!S.k) h += KINDS.map(k => shelf(KIND[k], ranked(k, p).slice(0, 14))).join('') + shelf('Documentales', ranked('D', p).slice(0, KINDS.includes('D') ? 0 : 14));
  document.getElementById('view').innerHTML = h;
  observeCovers(); fitArts();
};
const LINK = {F:'https://www.justwatch.com/es/buscar?q=', D:'https://www.justwatch.com/es/buscar?q=', S:'https://www.justwatch.com/es/buscar?q=', M:'https://open.spotify.com/search/', B:'https://www.google.com/search?tbm=bks&q=', P:'https://open.spotify.com/search/'};
function detail(id) {
  const x = get(id); if (!x) return;
  openId = x.id;
  const p = profile(x.k);
  const near = ofKind(x.k).filter(o => o.id !== x.id && !(o.id in S.r) && !(S.known || {})[o.id]).map(o => [o, o.g.filter(g => x.g.includes(g)).length]).filter(a => a[1]).sort((a, b) => b[1] - a[1]).slice(0, 8).map(a => a[0]);
  sheet.innerHTML = '<button class="close" data-close aria-label="Cerrar">✕</button><div class="top">' + art(x) + '<div><small>' + esc(by(x) || kindName(x.k)) + ' · ' + Number(x.y) + '</small><h2>' + esc(name(x)) + '</h2><p><b>' + esc(by(x)) + '</b></p><p class="about"></p><p>' + esc(why(x, p)) + '</p><p>' + x.g.map(esc).join(' · ') + '</p><a href="' + LINK[x.k] + E(x.t) + '" target="_blank" rel="noopener noreferrer">' + (x.k === 'B' ? 'Buscar el libro' : x.k === 'M' || x.k === 'P' ? 'Escuchar' : 'Dónde verlo') + '</a></div></div><div class="acts">' + ACTIONS.map(([a, n]) => '<button data-a="' + a + '" data-id="' + Number(x.id) + '" aria-pressed="' + (a === 'save' ? S.saved.includes(x.id) : a === 'seen' ? !!(S.known || {})[x.id] : S.r[x.id] === a) + '">' + n + '</button>').join('') + '</div>' + shelf('Parecidos', near);
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  about(x);
  observeCovers();
}
async function webSearch() {
  const t = document.getElementById('q').value.trim(); if (!t) return;
  q = t;
  const it = async (k, entity) => (await J('https://itunes.apple.com/search?limit=8&country=es&entity=' + entity + '&term=' + E(t))).results.forEach(r => add(k, r.collectionName, parseInt(r.releaseDate, 10), r.primaryGenreName, r.artworkUrl100 && hd(r.artworkUrl100), r.artistName));
  const jobs = [it('M', 'album'), it('P', 'podcast'),
    J('https://api.tvmaze.com/search/shows?q=' + E(t)).then(d => d.forEach(({show: s}) => add('S', s.name, parseInt(s.premiered, 10), s.genres.join(' '), s.image && s.image.original))),
    J('https://openlibrary.org/search.json?limit=8&q=' + E(t)).then(d => d.docs.forEach(b => add('B', b.title, b.first_publish_year, '', b.cover_i && 'https://covers.openlibrary.org/b/id/' + Number(b.cover_i) + '-L.jpg', b.author_name && b.author_name[0])))];
  if (S.keys.tmdb) jobs.push(J('https://api.themoviedb.org/3/search/movie?language=es-ES&api_key=' + E(S.keys.tmdb) + '&query=' + E(t)).then(d => d.results.slice(0, 8).forEach(m => add('F', m.title, parseInt(m.release_date, 10), m.genre_ids.map(g => GEN[g] || '').join(' '), m.poster_path && 'https://image.tmdb.org/t/p/w500' + m.poster_path))));
  await Promise.allSettled(jobs);
  save(); render();
}
document.addEventListener('click', e => {
  if (e.target === sheet || e.target.closest('[data-close]')) return sheet.close();
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.open) detail(+b.dataset.open);
  else if (b.dataset.a && sheet.open) detail(openId);
  else if ('surprise' in b.dataset) { const p = profile(S.k), l = ranked(S.k, p), far = l.filter(x => x.g.some(g => !p[g])); const pool = far.length ? far : l; if (pool.length) detail(pool[Math.floor(Math.random() * pool.length)].id); }
  else if ('web' in b.dataset) { b.textContent = 'Buscando…'; webSearch(); }
  else if (b.dataset.v) scrollTo(0, 0);
});

/* ---------- v3: nitidez, autores, motor y catálogo mundial ---------- */
function hd(u) { return u && u.replace(/\/\d+x\d+(bb)?(-\d+)?\.(jpg|png|webp)$/, '/1200x1200bb.jpg').replace('/t/p/w500/', '/t/p/w780/').replace('/medium_portrait/', '/original_untouched/'); }
function by(x) { return x.a || (S.meta && S.meta[x.id] && S.meta[x.id].a) || ''; }
function name(x) { const m = S.meta && S.meta[x.id]; if (m && m.n) return m.n; const a = by(x); return a && x.t.endsWith(' ' + a) ? x.t.slice(0, -a.length - 1) : x.t; }
S.meta = S.meta || {};
const asked = new Set(); let metaQ = Promise.resolve();
function needMeta() {
  document.querySelectorAll('[data-open]').forEach(el => {
    const x = get(el.dataset.open);
    if (!x || x.k !== 'M' || by(x) || asked.has(x.id)) return;
    asked.add(x.id);
    metaQ = metaQ.then(async () => {
      try {
        const r = (await J('https://itunes.apple.com/search?entity=album&limit=1&term=' + E(x.t))).results[0];
        if (r && x.t.toLowerCase().includes(r.artistName.toLowerCase())) {
          S.meta[x.id] = {a: r.artistName, n: r.collectionName}; save();
          el.querySelector('b').textContent = r.collectionName;
          el.querySelector('small').textContent = r.artistName + ' · ' + x.y;
        }
      } catch (e) {}
      await wait(3100);
    });
  });
}
function score(x, p) {
  const c = score.ctx || context();
  let s = x.g.reduce((t, g) => t + (p[g] || 0) * (c.idf[g] || 1), 0) / Math.sqrt(x.g.length || 1);
  s = Math.tanh(s / 8) * 4;
  s += 1.5 * (c.who[by(x)] || 0) + 0.4 * (c.dec[Math.floor(x.y / 10)] || 0);
  return s + (x.v ? (x.v - 6.5) * 0.4 : 0);
}
function context() {
  const n = {}, idf = {}, who = {}, dec = {}, items = all();
  items.forEach(x => x.g.forEach(g => n[g] = (n[g] || 0) + 1));
  for (const g in n) idf[g] = Math.min(3, Math.max(0.5, Math.log(items.length / n[g]) / 2));
  for (const id in S.r) {
    const x = get(id), w = W[S.r[id]] || 0; if (!x) continue;
    if (by(x)) who[by(x)] = Math.max(-2, Math.min(3, (who[by(x)] || 0) + w));
    dec[Math.floor(x.y / 10)] = Math.max(-2, Math.min(2, (dec[Math.floor(x.y / 10)] || 0) + w / 2));
  }
  (S.artists || []).forEach(a => who[a] = Math.max(who[a] || 0, 1.5));
  return {idf, who, dec};
}
function ranked(kind, p) {
  score.ctx = context();
  const seen = {}, l = ofKind(kind).filter(x => !(x.id in S.r) && !(S.known || {})[x.id]).map(x => [x, score(x, p) + (x.id * 7 + new Date().getDate()) % 13 / 40]).sort((a, b) => b[1] - a[1]).map(a => a[0]);
  score.ctx = null;
  const first = [], rest = [];
  l.forEach(x => { const a = by(x); seen[a] = (seen[a] || 0) + 1; (a && seen[a] > 2 ? rest : first).push(x); });
  return first.concat(rest);
}
function add(k, t, y, genres, img, author, vote) {
  if (!t || !img || all().some(x => x.k === k && norm(x.t) === norm(t))) return;
  const id = newId(), x = {id, k, t: clean(t), y: y || new Date().getFullYear(), g: autoTags(genres)};
  if (author) x.a = clean(author);
  if (vote) x.v = Math.round(vote * 10) / 10;
  S.extra.push(x); S.img[id] = img;
}
const PAISES = ['es','us','gb','mx','ar','co','br','fr','it','de','jp','kr','in','ng'];
const pick_ = (l, n) => l.slice().sort(() => Math.random() - 0.5).slice(0, n);
async function charts(c, k, feed) {
  const d = await J('https://itunes.apple.com/' + c + '/rss/' + feed + '/limit=60/json');
  (d.feed.entry || []).forEach(e => add(k, e['im:name'].label, parseInt(e['im:releaseDate'] && e['im:releaseDate'].label, 10), e.category.attributes.label, hd(e['im:image'].slice(-1)[0].label), e['im:artist'] && e['im:artist'].label));
}
async function series(page) {
  const d = await J('https://api.tvmaze.com/shows?page=' + page);
  d.filter(s => s.image && s.rating.average >= 7.2).forEach(s => add('S', s.name, parseInt(s.premiered, 10), s.genres.join(' '), s.image.original, (s.network || s.webChannel || {}).name, s.rating.average));
}
async function books(sub) {
  const d = await J('https://openlibrary.org/subjects/' + sub + '.json?limit=30&offset=' + Math.floor(Math.random() * 60));
  d.works.filter(w => w.cover_id).forEach(w => add('B', w.title, w.first_publish_year, sub, 'https://covers.openlibrary.org/b/id/' + w.cover_id + '-L.jpg', w.authors && w.authors[0] && w.authors[0].name));
}
async function films() {
  if (!S.keys.tmdb) return;
  const api = (path, q) => J('https://api.themoviedb.org/3/' + path + '?language=es-ES&api_key=' + E(S.keys.tmdb) + (q || ''));
  const push = m => add(m.genre_ids.includes(99) ? 'D' : 'F', m.title, parseInt(m.release_date, 10), m.genre_ids.map(g => (GEN[g] || '') + ' ' + ({18:'drama',35:'comedy',80:'crime',99:'document',53:'thriller',878:'science'}[g] || '')).join(' '), m.poster_path && 'https://image.tmdb.org/t/p/w780' + m.poster_path, '', m.vote_average);
  const jobs = ['es','en','fr','it','de','ja','ko','zh','hi','pt','fa','sv'].map(l => api('discover/movie', '&sort_by=vote_average.desc&vote_count.gte=300&with_original_language=' + l));
  jobs.push(api('trending/movie/week'), api('discover/movie', '&with_genres=99&sort_by=vote_count.desc'));
  Object.keys(S.r).filter(id => W[S.r[id]] > 0).map(get).filter(x => x && x.k === 'F').slice(-6).forEach(x => jobs.push(api('search/movie', '&query=' + E(x.t) + '&year=' + x.y).then(d => d.results[0] ? api('movie/' + d.results[0].id + '/recommendations') : {results: []})));
  (await Promise.allSettled(jobs)).forEach(r => r.status === 'fulfilled' && r.value.results.forEach(push));
}
let busy = false;
async function discover() {
  const today = 'v3 ' + new Date().toDateString();
  if (busy || S.day === today) return;
  busy = true;
  const jobs = [films(), myArtists()];
  pick_(PAISES, 6).concat('es').forEach(c => jobs.push(charts(c, 'M', 'topalbums'), charts(c, 'P', 'toppodcasts')));
  pick_([0,1,2,3,4,5,6,7,8,9], 4).forEach(n => jobs.push(series(n)));
  pick_(['literary_fiction','mystery','philosophy','science_fiction','history','poetry','fantasy','biography','spanish_literature','japanese_literature','latin_american_literature','african_literature','russian_literature','psychology','science'], 8).forEach(x => jobs.push(books(x)));
  await Promise.allSettled(jobs);
  if (S.extra.length > 2500) {
    S.extra = S.extra.filter((x, i) => x.id in S.r || S.saved.includes(x.id) || i >= S.extra.length - 2200);
    const ids = new Set(S.extra.map(x => x.id));
    for (const id in S.img) if (+id >= 100000 && !ids.has(+id)) delete S.img[id];
  }
  S.day = today; busy = false; save();
  if (view !== 'Conexiones' && !sheet.open) render();
}
async function myArtists() {
  for (const a of pick_(S.artists || [], 8)) {
    const d = await J('https://itunes.apple.com/search?entity=album&attribute=artistTerm&limit=6&term=' + E(a));
    d.results.forEach(r => add('M', r.collectionName, parseInt(r.releaseDate, 10), r.primaryGenreName, hd(r.artworkUrl100), r.artistName));
  }
}
async function about(x) {
  try {
    const hint = {F:' película', S:' serie', D:' documental', M:' álbum ' + by(x), B:' libro ' + by(x), P:' podcast'}[x.k];
    const d = await J('https://es.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&gsrsearch=' + E(name(x) + hint) + '&prop=extracts&exintro=1&explaintext=1&exsentences=3');
    const page = Object.values((d.query && d.query.pages) || {})[0];
    const el = sheet.querySelector('.about');
    if (el && openId === x.id && page && norm(page.title).includes(norm(name(x)))) el.textContent = page.extract + ' (Wikipedia)';
  } catch (e) {}
}
const render3 = render;
render = function () {
  render3();
  if (view === 'Inicio') {
    const liked = Object.keys(S.r).filter(id => W[S.r[id]] > 0).map(get).filter(Boolean).slice(-2).reverse();
    document.getElementById('view').insertAdjacentHTML('beforeend', liked.map(x => shelf('Porque te gustó ' + esc(name(x)), ofKind(x.k).filter(o => o.id !== x.id && !(o.id in S.r) && !(S.known || {})[o.id]).map(o => [o, o.g.filter(g => x.g.includes(g)).length + (by(x) && by(o) === by(x) ? 5 : 0) + (o.v || 0) / 20]).filter(a => a[1] >= 1).sort((a, b) => b[1] - a[1]).slice(0, 14).map(a => a[0]))).join(''));
    observeCovers(); fitArts();
  }
  needMeta();
};
document.addEventListener('click', e => { if (e.target.closest('[data-new]')) { S.day = ''; progress('Buscando contenido nuevo…'); discover().then(() => progress('Listo: ' + S.extra.length + ' títulos añadidos.')); } });
render();
discover();

/* ---------- v4: recomendación del día, temas de fondo y empezar de cero ---------- */
function dailyPick(top) {
  const d = new Date().toDateString(), key = S.k || 'todo';
  if (!S.daily || !S.daily.ids) S.daily = {d, ids: {}, prev: {}};
  if (S.daily.d !== d) S.daily = {d, ids: {}, prev: S.daily.ids};
  const saved = get(S.daily.ids[key]);
  if (saved && (!S.k || saved.k === S.k)) return saved;
  const x = top.find(o => o.id !== (S.daily.prev || {})[key]) || top[0];
  if (x) { S.daily.ids[key] = x.id; save(); }
  return x;
}
function feedback(x) {
  const r = S.r[x.id];
  return '<p>¿Qué te parece la de hoy?</p><div class="acts">' + [['love','Me encanta'],['like','Me gusta'],['no','No es para mí'],['seen','Ya la conozco']].map(([a, n]) => '<button data-a="' + a + '" data-id="' + Number(x.id) + '" aria-pressed="' + (a === 'seen' ? !!(S.known || {})[x.id] : r === a) + '">' + n + '</button>').join('') + '</div>' + (r ? '<p>Anotado. Lo tendré en cuenta para las próximas.</p>' : '');
}
const DEEP = [
  ['soledad', /soledad|solitari|aislad|aislamiento|loneli|isolat/], ['memoria y pasado', /memoria|recuerdo|nostalgi|pasado|memory/],
  ['duelo y pérdida', /duelo|pérdida|muerte de|viud|grief|loss/], ['culpa y redención', /culpa|redenci|remordimiento|guilt|redemption/],
  ['poder y corrupción', /poder|corrupci|dictad|totalitar|régimen|corruption/], ['desigualdad', /desigual|pobreza|clase (social|obrera|alta)|precari|class differences|poverty/],
  ['búsqueda de identidad', /identidad|quién es|sí mism|identity/], ['crecer', /adolescen|infancia|madurez|juventud|coming of age/],
  ['lazos familiares', /familia|padre|madre|herman|family/], ['amor complicado', /amor|romance|desamor|pareja|love/],
  ['obsesión', /obses|fanátic|obsess/], ['lo absurdo', /absurd|surreal|kafk/], ['control y tecnología', /vigilancia|algoritmo|inteligencia artificial|distop|surveillance|dystop/],
  ['resistencia', /rebel|resistencia|revoluci|lucha|protesta|rebellion/], ['verdad y engaño', /mentira|engaño|manipula|verdad|secreto|conspira/],
  ['naturaleza', /naturaleza|climátic|selva|océano|nature/], ['violencia y sus huellas', /violencia|asesin|guerra|trauma|murder|war/], ['el sentido de la vida', /existencia|sentido de la vida|filos|existential/]];
S.deep = S.deep || {};
let enriching = false;
async function themesOf(x) {
  const hint = {F:' película', S:' serie', D:' documental', M:' álbum ' + by(x), B:' libro ' + by(x), P:' podcast'}[x.k];
  const d = await J('https://es.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&gsrsearch=' + E(name(x) + hint) + '&prop=extracts&explaintext=1&exchars=1200');
  const pg = Object.values((d.query && d.query.pages) || {})[0];
  let text = pg && norm(pg.title).includes(norm(name(x))) ? pg.extract : '';
  if (S.keys.tmdb && (x.k === 'F' || x.k === 'D')) {
    const api = p => J('https://api.themoviedb.org/3/' + p + (p.includes('?') ? '&' : '?') + 'language=es-ES&api_key=' + E(S.keys.tmdb));
    const m = (await api('search/movie?query=' + E(name(x)) + '&year=' + x.y)).results[0];
    if (m) text += ' ' + m.overview + ' ' + (await api('movie/' + m.id + '/keywords')).keywords.map(k => k.name).join(' ');
  }
  text = text.toLowerCase();
  return DEEP.filter(a => a[1].test(text)).map(a => a[0]).slice(0, 5);
}
async function enrich() {
  if (enriching) return;
  enriching = true;
  const rated = Object.keys(S.r).map(get).filter(Boolean), p = profile('');
  const todo = rated.concat(KINDS.concat('D').flatMap(k => ranked(k, p).slice(0, 15))).filter(x => !S.deep[x.id]).slice(0, 60);
  for (const x of todo) {
    try { S.deep[x.id] = await themesOf(x); } catch (e) {}
    await wait(350);
  }
  enriching = false; save();
  if (todo.length && !sheet.open && (view === 'Inicio' || view === 'Mi gusto')) { const y = scrollY; render(); scrollTo(0, y); }
}
const context3 = context;
context = function () {
  const c = context3(); c.deep = {};
  for (const id in S.r) (S.deep[id] || []).forEach(t => c.deep[t] = (c.deep[t] || 0) + (W[S.r[id]] || 0));
  return c;
};
const score3 = score;
score = function (x, p) {
  const c = score.ctx || context(), t = S.deep[x.id] || [];
  return score3(x, p) + Math.max(-3, Math.min(4, t.reduce((n, g) => n + (c.deep[g] || 0), 0) / Math.sqrt(t.length || 1) * 0.7));
};
const why3 = why;
why = (x, p) => {
  let best = null, shared = [];
  for (const id in S.r) {
    if (+id === x.id || !(W[S.r[id]] > 0)) continue;
    const both = (S.deep[x.id] || []).filter(t => (S.deep[id] || []).includes(t)), o = get(id);
    if (o && both.length + (o.k !== x.k ? 0.5 : 0) > shared.length + (best && best.k !== x.k ? 0.5 : 0) && both.length) { best = o; shared = both; }
  }
  return best ? 'Conecta con ' + name(best) + ' (' + kindName(best.k).toLowerCase() + '): en ambos aparece ' + shared.slice(0, 2).join(' y ') + '.' : why3(x, p);
};
function restart() {
  S = {...S, r:{}, saved:[], adj:{}, sig:{}, artists:[], daily:null, duel:0, keys: {tmdb: S.keys.tmdb || ''}};
  pick = null; save(); view = 'Inicio'; render(); scrollTo(0, 0);
}
const render4 = render;
render = function () {
  render4();
  if (view !== 'Mi gusto') return;
  const top = Object.entries(context().deep).filter(a => a[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 6);
  document.getElementById('view').insertAdjacentHTML('beforeend', '<h2>Lo que hay debajo</h2>' + (top.length ? top.map(([t]) => '<p><b>' + esc(t) + '</b>: ' + Object.keys(S.r).filter(id => W[S.r[id]] > 0 && (S.deep[id] || []).includes(t)).map(get).filter(Boolean).slice(0, 4).map(o => esc(name(o)) + ' (' + kindName(o.k).toLowerCase() + ')').join(', ') + '</p>').join('') : '<p>Valora varias cosas y aquí aparecerán los temas que las unen.</p>') + '<h2>Empezar de cero</h2><p>Borra valoraciones, guardados e importaciones. Se conservan el catálogo y tu clave de TMDB.</p><button data-restart>Olvidar todo sobre mí</button>');
};
let timer;
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('restart' in b.dataset) { if (b.textContent !== 'Pulsa otra vez para borrar') b.textContent = 'Pulsa otra vez para borrar'; else restart(); return; }
  clearTimeout(timer); timer = setTimeout(enrich, 1200);
});
S.known = S.known || {};
for (const id in S.r) if (S.r[id] === 'seen') { S.known[id] = 1; delete S.r[id]; }
save();
/* ---------- Letterboxd: entran todas las películas ---------- */
async function resolveFilm(title, year) {
  let x = all().find(m => (m.k === 'F' || m.k === 'D') && norm(m.t) === norm(title) && (!year || Math.abs(m.y - year) <= 1));
  if (x) return x;
  let m = null;
  if (S.keys.tmdb) try {
    const q = 'https://api.themoviedb.org/3/search/movie?language=es-ES&api_key=' + E(S.keys.tmdb) + '&query=' + E(title);
    m = (await J(q + (year ? '&year=' + year : ''))).results[0] || (await J(q)).results[0];
  } catch (e) {}
  const ids = (m && m.genre_ids) || [];
  x = {id: newId(), k: ids.includes(99) ? 'D' : 'F', t: clean(title), y: year || new Date().getFullYear(), g: [...new Set(ids.map(g => GEN[g]).filter(Boolean))]};
  if (m && m.vote_average) x.v = m.vote_average;
  S.extra.push(x);
  if (m && m.poster_path) S.img[x.id] = 'https://image.tmdb.org/t/p/w780' + m.poster_path;
  return x;
}
function rateImported(x, opinion) {
  S.known = S.known || {}; S.known[x.id] = 1;
  if (opinion !== 'seen') S.r[x.id] = opinion;
}
render();
enrich();
