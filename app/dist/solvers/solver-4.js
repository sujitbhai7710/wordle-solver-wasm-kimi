
// WordleBot Solver for 4-letter words
// Optimized with embedded wordlists - Improved Algorithm

const ALL_WORDS = ["AAHS", "AALS", "ABAS", "ABBA", "ABBE", "ABED", "ABET", "ABLE", "ABLY", "ABOS", "ABRI", "ABUT", "ABYE", "ABYS", "ACED", "ACES", "ACHE", "ACHY", "ACID", "ACME", "ACNE", "ACRE", "ACTA", "ACTS", "ACYL", "ADDS", "ADIT", "ADOS", "ADZE", "AEON", "AERO", "AERY", "AFAR", "AGAR", "AGAS", "AGED", "AGEE", "AGER", "AGES", "AGHA", "AGIN", "AGIO", "AGLY", "AGMA", "AGOG", "AGON", "AGUE", "AHED", "AHEM", "AHIS", "AHOY", "AIDE", "AIDS", "AILS", "AIMS", "AINS", "AIRN", "AIRS", "AIRT", "AIRY", "AITS", "AJAR", "AJEE", "AKEE", "AKIN", "ALAE", "ALAN", "ALAR", "ALAS", "ALBA", "ALBS", "ALEC", "ALEE", "ALEF", "ALES", "ALFA", "ALGA", "ALIF", "ALIT", "ALKY", "ALLS", "ALLY", "ALMA", "ALME", "ALMS", "ALOE", "ALOW", "ALPS", "ALSO", "ALTO", "ALTS", "ALUM", "AMAH", "AMAS", "AMBO", "AMEN", "AMIA", "AMID", "AMIE", "AMIN", "AMIR", "AMIS", "AMMO", "AMOK", "AMPS", "AMUS", "AMYL", "ANAL", "ANAS", "ANDS", "ANES", "ANEW", "ANGA", "ANIL", "ANIS", "ANKH", "ANNA", "ANOA", "ANON", "ANSA", "ANTA", "ANTE", "ANTI", "ANTS", "ANUS", "APED", "APER", "APES", "APEX", "APOD", "APOS", "APPS", "APSE", "AQUA", "ARAK", "ARBS", "ARCH", "ARCO", "ARCS", "AREA", "ARES", "ARFS", "ARIA", "ARID", "ARIL", "ARKS", "ARMS", "ARMY", "ARSE", "ARTS", "ARTY", "ARUM", "ARVO", "ARYL", "ASCI", "ASEA", "ASHY", "ASKS", "ASPS", "ATAP", "ATES", "ATMA", "ATOM", "ATOP", "AUKS", "AULD", "AUNT", "AURA", "AUTO", "AVER", "AVES", "AVID", "AVOS", "AVOW", "AWAY", "AWED", "AWEE", "AWES", "AWLS", "AWNS", "AWNY", "AWOL", "AWRY", "AXAL", "AXED", "AXEL", "AXES", "AXIL", "AXIS", "AXLE", "AXON", "AYAH", "AYES", "AYIN", "AZAN", "AZON", "BAAL", "BAAS", "BABA", "BABE", "BABU", "BABY", "BACH", "BACK", "BADE", "BADS", "BAFF", "BAGS", "BAHT", "BAIL", "BAIT", "BAKE", "BALD", "BALE", "BALK", "BALL", "BALM", "BALS", "BAMS", "BAND", "BANE", "BANG", "BANI", "BANK", "BANS", "BAPS", "BARB", "BARD", "BARE", "BARF", "BARK", "BARM", "BARN", "BARS", "BASE", "BASH", "BASK", "BASS", "BAST", "BATE", "BATH", "BATS", "BATT", "BAUD", "BAWD", "BAWL", "BAYS", "BEAD", "BEAK", "BEAM", "BEAN", "BEAR", "BEAT", "BEAU", "BECK", "BEDS", "BEDU", "BEEF", "BEEN", "BEEP", "BEER", "BEES", "BEET", "BEGS", "BELL", "BELS", "BELT", "BEMA", "BEND", "BENE", "BENS", "BENT", "BERG", "BERK", "BERM", "BEST", "BETA", "BETH", "BETS", "BEVY", "BEYS", "BHUT", "BIAS", "BIBB", "BIBS", "BICE", "BIDE", "BIDI", "BIDS", "BIER", "BIFF", "BIGS", "BIKE", "BILE", "BILK", "BILL", "BIMA", "BIND", "BINE", "BINS", "BINT", "BIOG", "BIOS", "BIRD", "BIRK", "BIRL", "BIRO", "BIRR", "BISE", "BISK", "BITE", "BITS", "BITT", "BIZE", "BLAB", "BLAE", "BLAH", "BLAM", "BLAT", "BLAW", "BLEB", "BLED", "BLET", "BLEW", "BLIN", "BLIP", "BLOB", "BLOC", "BLOG", "BLOT", "BLOW", "BLUB", "BLUE", "BLUR", "BOAR", "BOAS", "BOAT", "BOBS", "BOCK", "BODE", "BODS", "BODY", "BOFF", "BOGS", "BOGY", "BOHO", "BOIL", "BOLA", "BOLD", "BOLE", "BOLL", "BOLO", "BOLT", "BOMB", "BOND", "BONE", "BONG", "BONK", "BONY", "BOOB", "BOOK", "BOOM", "BOON", "BOOR", "BOOS", "BOOT", "BOPS", "BORA", "BORE", "BORK", "BORN", "BORT", "BOSH", "BOSK", "BOSS", "BOTA", "BOTH", "BOTS", "BOTT", "BOUT", "BOWL", "BOWS", "BOXY", "BOYO", "BOYS", "BOZO", "BRAD", "BRAE", "BRAG", "BRAN", "BRAS", "BRAT", "BRAW", "BRAY", "BRED", "BREE", "BREN", "BREW", "BRIE", "BRIG", "BRIM", "BRIN", "BRIO", "BRIS", "BRIT", "BROO", "BROS", "BROW", "BRRR", "BRUT", "BRUX", "BUBO", "BUBS", "BUBU", "BUCK", "BUDS", "BUFF", "BUGS", "BUHL", "BUHR", "BULB", "BULK", "BULL", "BUMF", "BUMP", "BUMS", "BUNA", "BUND", "BUNG", "BUNK", "BUNN", "BUNS", "BUNT", "BUOY", "BURA", "BURB", "BURD", "BURG", "BURL", "BURN", "BURP", "BURR", "BURS", "BURY", "BUSH", "BUSK", "BUSS", "BUST", "BUSY", "BUTE", "BUTS", "BUTT", "BUYS", "BUZZ", "BYES", "BYRE", "BYRL", "BYTE", "CABS", "CACA", "CADE", "CADI", "CADS", "CAFE", "CAFF", "CAGE", "CAGY", "CAID", "CAIN", "CAKE", "CAKY", "CALF", "CALK", "CALL", "CALM", "CALO", "CALX", "CAME", "CAMO", "CAMP", "CAMS", "CANE", "CANS", "CANT", "CAPE", "CAPH", "CAPO", "CAPS", "CARB", "CARD", "CARE", "CARK", "CARL", "CARN", "CARP", "CARR", "CARS", "CART", "CASA", "CASE", "CASH", "CASK", "CAST", "CATE", "CATS", "CAUL", "CAVE", "CAVY", "CAWS", "CAYS", "CECA", "CEDE", "CEDI", "CEES", "CEIL", "CELL", "CELS", "CELT", "CENT", "CEPE", "CEPS", "CERE", "CERO", "CESS", "CETE", "CHAD", "CHAI", "CHAM", "CHAO", "CHAP", "CHAR", "CHAT", "CHAW", "CHAY", "CHEF", "CHEW", "CHEZ", "CHIA", "CHIC", "CHID", "CHIN", "CHIP", "CHIS", "CHIT", "CHON", "CHOP", "CHOW", "CHUB", "CHUG", "CHUM", "CIAO", "CIGS", "CINE", "CION", "CIRE", "CIST", "CITE", "CITY", "CLAD", "CLAG", "CLAM", "CLAN", "CLAP", "CLAW", "CLAY", "CLEF", "CLEW", "CLIP", "CLOD", "CLOG", "CLON", "CLOP", "CLOT", "CLOY", "CLUB", "CLUE", "COAL", "COAT", "COAX", "COBB", "COBS", "COCA", "COCK", "COCO", "CODA", "CODE", "CODS", "COED", "COFF", "COFT", "COGS", "COHO", "COIF", "COIL", "COIN", "COIR", "COKE", "COKY", "COLA", "COLD", "COLE", "COLS", "COLT", "COLY", "COMA", "COMB", "COME", "COMP", "CONE", "CONI", "CONK", "CONN", "CONS", "CONY", "COOF", "COOK", "COOL", "COON", "COOP", "COOS", "COOT", "COPE", "COPS", "COPY", "CORD", "CORE", "CORF", "CORK", "CORM", "CORN", "CORS", "CORY", "COSH", "COSS", "COST", "COSY", "COTE", "COTS", "COUP", "COVE", "COWL", "COWS", "COWY", "COXA", "COYS", "COZY", "CRAB", "CRAG", "CRAM", "CRAP", "CRAW", "CRED", "CREW", "CRIB", "CRIS", "CRIT", "CROC", "CROP", "CROW", "CRUD", "CRUS", "CRUX", "CUBE", "CUBS", "CUDS", "CUED", "CUES", "CUFF", "CUIF", "CUKE", "CULL", "CULM", "CULT", "CUNT", "CUPS", "CURB", "CURD", "CURE", "CURF", "CURL", "CURN", "CURR", "CURS", "CURT", "CUSK", "CUSP", "CUSS", "CUTE", "CUTS", "CWMS", "CYAN", "CYMA", "CYME", "CYST", "CZAR", "DABS", "DACE", "DADA", "DADO", "DADS", "DAFF", "DAFT", "DAGO", "DAGS", "DAHL", "DAHS", "DAIS", "DAKS", "DALE", "DALS", "DAME", "DAMN", "DAMP", "DAMS", "DANG", "DANK", "DANS", "DAPS", "DARB", "DARE", "DARK", "DARN", "DART", "DASH", "DATA", "DATE", "DATO", "DAUB", "DAUT", "DAVY", "DAWK", "DAWN", "DAWS", "DAWT", "DAYS", "DAZE", "DEAD", "DEAF", "DEAL", "DEAN", "DEAR", "DEBS", "DEBT", "DECK", "DECO", "DEED", "DEEM", "DEEP", "DEER", "DEES", "DEET", "DEFI", "DEFT", "DEFY", "DEIL", "DEKE", "DELE", "DELF", "DELI", "DELL", "DELS", "DELT", "DEME", "DEMO", "DEMY", "DENE", "DENI", "DENS", "DENT", "DENY", "DERE", "DERM", "DESK", "DEVA", "DEVS", "DEWS", "DEWY", "DEXY", "DEYS", "DHAK", "DHAL", "DHOW", "DIAL", "DIBS", "DICE", "DICK", "DIDO", "DIDY", "DIED", "DIEL", "DIES", "DIET", "DIFF", "DIFS", "DIGS", "DIKE", "DILL", "DIME", "DIMS", "DINE", "DING", "DINK", "DINO", "DINS", "DINT", "DIOL", "DIPS", "DIPT", "DIRE", "DIRK", "DIRL", "DIRT", "DISC", "DISH", "DISK", "DISS", "DITA", "DITE", "DITS", "DITZ", "DIVA", "DIVE", "DJIN", "DOAT", "DOBY", "DOCK", "DOCS", "DODO", "DOER", "DOES", "DOFF", "DOGE", "DOGS", "DOGY", "DOIT", "DOJO", "DOLE", "DOLL", "DOLS", "DOLT", "DOME", "DOMS", "DONA", "DONE", "DONG", "DONS", "DOOM", "DOOR", "DOPA", "DOPE", "DOPY", "DORE", "DORK", "DORM", "DORP", "DORR", "DORS", "DORY", "DOSE", "DOSS", "DOST", "DOTE", "DOTH", "DOTS", "DOTY", "DOUM", "DOUR", "DOUX", "DOVE", "DOWN", "DOWS", "DOXY", "DOZE", "DOZY", "DRAB", "DRAG", "DRAM", "DRAT", "DRAW", "DRAY", "DREE", "DREG", "DREK", "DREW", "DRIB", "DRIP", "DROP", "DRUB", "DRUG", "DRUM", "DRYS", "DUAD", "DUAL", "DUBS", "DUCE", "DUCI", "DUCK", "DUCT", "DUDE", "DUDS", "DUEL", "DUES", "DUET", "DUFF", "DUGS", "DUIT", "DUKE", "DULL", "DULY", "DUMA", "DUMB", "DUMP", "DUNE", "DUNG", "DUNK", "DUNS", "DUNT", "DUOS", "DUPE", "DUPS", "DURA", "DURE", "DURN", "DURO", "DURR", "DUSK", "DUST", "DUTY", "DYAD", "DYED", "DYER", "DYES", "DYKE", "DYNE", "EACH", "EARL", "EARN", "EARS", "EASE", "EAST", "EASY", "EATH", "EATS", "EAUX", "EAVE", "EBBS", "EBON", "ECHE", "ECHO", "ECHT", "ECRU", "ECUS", "EDDO", "EDDY", "EDGE", "EDGY", "EDHS", "EDIT", "EELS", "EELY", "EERY", "EFFS", "EFTS", "EGAD", "EGAL", "EGER", "EGGS", "EGGY", "EGIS", "EGOS", "EIDE", "EKED", "EKES", "ELAN", "ELDS", "ELHI", "ELKS", "ELLS", "ELMS", "ELMY", "ELSE", "EMES", "EMEU", "EMIC", "EMIR", "EMIT", "EMMY", "EMUS", "EMYD", "ENDS", "ENGS", "ENOL", "ENOW", "ENUF", "ENVY", "EONS", "EPEE", "EPHA", "EPIC", "EPOS", "ERAS", "ERGO", "ERGS", "ERNE", "ERNS", "EROS", "ERRS", "ERST", "ESES", "ESNE", "ESPY", "ETAS", "ETCH", "ETHS", "ETIC", "ETNA", "ETUI", "EURO", "EVEN", "EVER", "EVES", "EVIL", "EWER", "EWES", "EXAM", "EXEC", "EXED", "EXES", "EXIT", "EXON", "EXPO", "EYAS", "EYED", "EYEN", "EYER", "EYES", "EYNE", "EYRA", "EYRE", "EYRY", "FABS", "FACE", "FACT", "FADE", "FADO", "FADS", "FAGS", "FAIL", "FAIN", "FAIR", "FAKE", "FALL", "FALX", "FAME", "FANE", "FANG", "FANO", "FANS", "FARD", "FARE", "FARL", "FARM", "FARO", "FART", "FASH", "FAST", "FATE", "FATS", "FAUN", "FAUX", "FAVA", "FAVE", "FAWN", "FAYS", "FAZE", "FEAL", "FEAR", "FEAT", "FECK", "FEDS", "FEEB", "FEED", "FEEL", "FEES", "FEET", "FEHS", "FELL", "FELT", "FEME", "FEMS", "FEND", "FENS", "FEOD", "FERE", "FERN", "FESS", "FEST", "FETA", "FETE", "FETS", "FEUD", "FEUS", "FIAR", "FIAT", "FIBS", "FICE", "FICO", "FIDO", "FIDS", "FIEF", "FIFE", "FIGS", "FILA", "FILE", "FILL", "FILM", "FILO", "FILS", "FIND", "FINE", "FINK", "FINO", "FINS", "FIRE", "FIRM", "FIRN", "FIRS", "FISC", "FISH", "FIST", "FITS", "FIVE", "FIXT", "FIZZ", "FLAB", "FLAG", "FLAK", "FLAM", "FLAN", "FLAP", "FLAT", "FLAW", "FLAX", "FLAY", "FLEA", "FLED", "FLEE", "FLEW", "FLEX", "FLEY", "FLIC", "FLIP", "FLIR", "FLIT", "FLOC", "FLOE", "FLOG", "FLOP", "FLOW", "FLUB", "FLUE", "FLUS", "FLUX", "FOAL", "FOAM", "FOBS", "FOCI", "FOES", "FOGS", "FOGY", "FOHN", "FOIL", "FOIN", "FOLD", "FOLK", "FOND", "FONS", "FONT", "FOOD", "FOOL", "FOOT", "FOPS", "FORA", "FORB", "FORD", "FORE", "FORK", "FORM", "FORT", "FOSS", "FOUL", "FOUR", "FOWL", "FOXY", "FOYS", "FOZY", "FRAE", "FRAG", "FRAP", "FRAT", "FRAY", "FREE", "FRET", "FRIG", "FRIT", "FRIZ", "FROE", "FROG", "FROM", "FROW", "FRUG", "FUBS", "FUCI", "FUCK", "FUDS", "FUEL", "FUGS", "FUGU", "FUJI", "FULL", "FUME", "FUMY", "FUND", "FUNK", "FUNS", "FURL", "FURS", "FURY", "FUSE", "FUSS", "FUTZ", "FUZE", "FUZZ", "FYCE", "FYKE", "GABS", "GABY", "GADI", "GADS", "GAED", "GAEN", "GAES", "GAFF", "GAGA", "GAGE", "GAGS", "GAIN", "GAIT", "GALA", "GALE", "GALL", "GALS", "GAMA", "GAMB", "GAME", "GAMP", "GAMS", "GAMY", "GANE", "GANG", "GAOL", "GAPE", "GAPS", "GAPY", "GARB", "GARS", "GASH", "GASP", "GAST", "GATE", "GATS", "GAUD", "GAUM", "GAUN", "GAUR", "GAVE", "GAWK", "GAWP", "GAYS", "GAZE", "GEAR", "GECK", "GEDS", "GEED", "GEEK", "GEES", "GEEZ", "GELD", "GELS", "GELT", "GEMS", "GENE", "GENS", "GENT", "GENU", "GERM", "GEST", "GETA", "GETS", "GEUM", "GHAT", "GHEE", "GHIS", "GIBE", "GIBS", "GIDS", "GIED", "GIEN", "GIES", "GIFT", "GIGA", "GIGS", "GILD", "GILL", "GILT", "GIMP", "GINK", "GINS", "GIPS", "GIRD", "GIRL", "GIRN", "GIRO", "GIRT", "GIST", "GITE", "GITS", "GIVE", "GLAD", "GLAM", "GLED", "GLEE", "GLEG", "GLEN", "GLEY", "GLIA", "GLIB", "GLIM", "GLOB", "GLOM", "GLOP", "GLOW", "GLUE", "GLUG", "GLUM", "GLUT", "GNAR", "GNAT", "GNAW", "GNUS", "GOAD", "GOAL", "GOAS", "GOAT", "GOBO", "GOBS", "GOBY", "GODS", "GOER", "GOES", "GOGO", "GOLD", "GOLF", "GONE", "GONG", "GOOD", "GOOF", "GOOK", "GOON", "GOOP", "GOOS", "GORE", "GORM", "GORP", "GORY", "GOSH", "GOTH", "GOUT", "GOWD", "GOWK", "GOWN", "GOYS", "GRAB", "GRAD", "GRAM", "GRAN", "GRAT", "GRAY", "GREE", "GREW", "GREY", "GRID", "GRIG", "GRIM", "GRIN", "GRIP", "GRIT", "GROG", "GROK", "GROT", "GROW", "GRUB", "GRUE", "GRUM", "GUAN", "GUAR", "GUCK", "GUDE", "GUFF", "GUID", "GULF", "GULL", "GULP", "GULS", "GUMS", "GUNK", "GUNS", "GURU", "GUSH", "GUST", "GUTS", "GUVS", "GUYS", "GYBE", "GYMS", "GYPS", "GYRE", "GYRI", "GYRO", "GYVE", "HAAF", "HAAR", "HABU", "HACK", "HADE", "HADJ", "HAED", "HAEM", "HAEN", "HAES", "HAET", "HAFT", "HAGS", "HAHA", "HAHS", "HAIK", "HAIL", "HAIR", "HAJI", "HAJJ", "HAKE", "HAKU", "HALE", "HALF", "HALL", "HALM", "HALO", "HALT", "HAME", "HAMS", "HAND", "HANG", "HANK", "HANT", "HAPS", "HARD", "HARE", "HARK", "HARL", "HARM", "HARP", "HART", "HASH", "HASP", "HAST", "HATE", "HATH", "HATS", "HAUL", "HAUT", "HAVE", "HAWK", "HAWS", "HAYS", "HAZE", "HAZY", "HEAD", "HEAL", "HEAP", "HEAR", "HEAT", "HEBE", "HECK", "HEED", "HEEL", "HEFT", "HEHS", "HEIL", "HEIR", "HELD", "HELL", "HELM", "HELO", "HELP", "HEME", "HEMP", "HEMS", "HENS", "HENT", "HERB", "HERD", "HERE", "HERL", "HERM", "HERN", "HERO", "HERS", "HEST", "HETH", "HETS", "HEWN", "HEWS", "HICK", "HIDE", "HIED", "HIES", "HIGH", "HIKE", "HILA", "HILI", "HILL", "HILT", "HIMS", "HIND", "HINS", "HINT", "HIPS", "HIRE", "HISN", "HISS", "HIST", "HITS", "HIVE", "HOAR", "HOAX", "HOBO", "HOBS", "HOCK", "HODS", "HOED", "HOER", "HOES", "HOGG", "HOGS", "HOKE", "HOLD", "HOLE", "HOLK", "HOLM", "HOLP", "HOLS", "HOLT", "HOLY", "HOME", "HOMO", "HOMY", "HONE", "HONG", "HONK", "HONS", "HOOD", "HOOF", "HOOK", "HOOP", "HOOT", "HOPE", "HOPS", "HORA", "HORN", "HOSE", "HOST", "HOTS", "HOUR", "HOVE", "HOWE", "HOWF", "HOWK", "HOWL", "HOWS", "HOYA", "HOYS", "HUBS", "HUCK", "HUED", "HUES", "HUFF", "HUGE", "HUGS", "HUIC", "HULA", "HULK", "HULL", "HUMP", "HUMS", "HUNG", "HUNH", "HUNK", "HUNS", "HUNT", "HURL", "HURT", "HUSH", "HUSK", "HUTS", "HWAN", "HYLA", "HYMN", "HYPE", "HYPO", "HYPS", "HYTE", "IAMB", "IBEX", "IBIS", "ICED", "ICES", "ICHS", "ICKY", "ICON", "IDEA", "IDEM", "IDES", "IDLE", "IDLY", "IDOL", "IDYL", "IFFY", "IGGS", "IGLU", "IKAT", "IKON", "ILEA", "ILEX", "ILIA", "ILKA", "ILKS", "ILLS", "ILLY", "IMAM", "IMID", "IMMY", "IMPI", "IMPS", "INBY", "INCH", "INFO", "INIA", "INKS", "INKY", "INLY", "INNS", "INRO", "INTI", "INTO", "IONS", "IOTA", "IRED", "IRES", "IRID", "IRIS", "IRKS", "IRON", "ISBA", "ISLE", "ISMS", "ITCH", "ITEM", "IWIS", "IXIA", "IZAR", "JABS", "JACK", "JADE", "JAGG", "JAGS", "JAIL", "JAKE", "JAMB", "JAMS", "JANE", "JAPE", "JARL", "JARS", "JATO", "JAUK", "JAUP", "JAVA", "JAWS", "JAYS", "JAZZ", "JEAN", "JEED", "JEEP", "JEER", "JEES", "JEEZ", "JEFE", "JEHU", "JELL", "JEON", "JERK", "JESS", "JEST", "JETE", "JETS", "JEUX", "JEWS", "JIAO", "JIBB", "JIBE", "JIBS", "JIFF", "JIGS", "JILL", "JILT", "JIMP", "JINK", "JINN", "JINS", "JINX", "JISM", "JIVE", "JIVY", "JOBS", "JOCK", "JOES", "JOEY", "JOGS", "JOHN", "JOIN", "JOKE", "JOKY", "JOLE", "JOLT", "JOSH", "JOSS", "JOTA", "JOTS", "JOUK", "JOWL", "JOWS", "JOYS", "JUBA", "JUBE", "JUCO", "JUDO", "JUGA", "JUGS", "JUJU", "JUKE", "JUKU", "JUMP", "JUNK", "JUPE", "JURA", "JURY", "JUST", "JUTE", "JUTS", "KAAS", "KABS", "KADI", "KAES", "KAFS", "KAGU", "KAIF", "KAIL", "KAIN", "KAKA", "KAKI", "KALE", "KAME", "KAMI", "KANA", "KANE", "KAON", "KAPA", "KAPH", "KARN", "KART", "KATA", "KATS", "KAVA", "KAYO", "KAYS", "KBAR", "KEAS", "KECK", "KEEF", "KEEK", "KEEL", "KEEN", "KEEP", "KEET", "KEFS", "KEGS", "KEIR", "KELP", "KELT", "KEMP", "KENO", "KENS", "KENT", "KEPI", "KEPS", "KEPT", "KERB", "KERF", "KERN", "KETO", "KEYS", "KHAF", "KHAN", "KHAT", "KHET", "KHIS", "KIBE", "KICK", "KIDS", "KIEF", "KIER", "KIFS", "KIKE", "KILL", "KILN", "KILO", "KILT", "KINA", "KIND", "KINE", "KING", "KINK", "KINO", "KINS", "KIPS", "KIRK", "KIRN", "KIRS", "KISS", "KIST", "KITE", "KITH", "KITS", "KIVA", "KIWI", "KLIK", "KNAP", "KNAR", "KNEE", "KNEW", "KNIT", "KNOB", "KNOP", "KNOT", "KNOW", "KNUR", "KOAN", "KOAS", "KOBO", "KOBS", "KOEL", "KOHL", "KOIS", "KOJI", "KOLA", "KOLO", "KONK", "KOOK", "KOPH", "KOPS", "KORA", "KORE", "KORS", "KOSS", "KOTO", "KRIS", "KUDO", "KUDU", "KUES", "KUFI", "KUNA", "KUNE", "KURU", "KVAS", "KYAK", "KYAR", "KYAT", "KYES", "KYTE", "LABS", "LACE", "LACK", "LACS", "LACY", "LADE", "LADS", "LADY", "LAGS", "LAIC", "LAID", "LAIN", "LAIR", "LAKE", "LAKH", "LAKY", "LALL", "LAMA", "LAMB", "LAME", "LAMP", "LAMS", "LAND", "LANE", "LANG", "LANK", "LAPS", "LARD", "LARI", "LARK", "LARS", "LASE", "LASH", "LASS", "LAST", "LATE", "LATH", "LATI", "LATS", "LATU", "LAUD", "LAVA", "LAVE", "LAVS", "LAWN", "LAWS", "LAYS", "LAZE", "LAZY", "LEAD", "LEAF", "LEAK", "LEAL", "LEAN", "LEAP", "LEAR", "LEAS", "LECH", "LEEK", "LEER", "LEES", "LEET", "LEFT", "LEGS", "LEHR", "LEIS", "LEKE", "LEKS", "LEKU", "LEND", "LENO", "LENS", "LENT", "LEPT", "LESS", "LEST", "LETS", "LEUD", "LEVA", "LEVO", "LEVY", "LEWD", "LEYS", "LIAR", "LIBS", "LICE", "LICH", "LICK", "LIDO", "LIDS", "LIED", "LIEF", "LIEN", "LIER", "LIES", "LIEU", "LIFE", "LIFT", "LIKE", "LILO", "LILT", "LILY", "LIMA", "LIMB", "LIME", "LIMN", "LIMO", "LIMP", "LIMY", "LINE", "LING", "LINK", "LINN", "LINO", "LINS", "LINT", "LINY", "LION", "LIPA", "LIPE", "LIPS", "LIRA", "LIRE", "LIRI", "LISP", "LIST", "LITE", "LITS", "LITU", "LIVE", "LOAD", "LOAF", "LOAM", "LOAN", "LOBE", "LOBO", "LOBS", "LOCA", "LOCH", "LOCI", "LOCK", "LOCO", "LODE", "LOFT", "LOGE", "LOGO", "LOGS", "LOGY", "LOID", "LOIN", "LOLL", "LONE", "LONG", "LOOF", "LOOK", "LOOM", "LOON", "LOOP", "LOOS", "LOOT", "LOPE", "LOPS", "LORD", "LORE", "LORN", "LORY", "LOSE", "LOSS", "LOST", "LOTA", "LOTH", "LOTI", "LOTS", "LOUD", "LOUP", "LOUR", "LOUT", "LOVE", "LOWE", "LOWN", "LOWS", "LUAU", "LUBE", "LUCE", "LUCK", "LUDE", "LUES", "LUFF", "LUGE", "LUGS", "LULL", "LULU", "LUMA", "LUMP", "LUMS", "LUNA", "LUNE", "LUNG", "LUNK", "LUNT", "LUNY", "LURE", "LURK", "LUSH", "LUST", "LUTE", "LUTZ", "LUVS", "LUXE", "LWEI", "LYCH", "LYES", "LYNX", "LYRE", "LYSE", "MAAR", "MABE", "MACE", "MACH", "MACK", "MACS", "MADE", "MADS", "MAES", "MAGE", "MAGI", "MAGS", "MAID", "MAIL", "MAIM", "MAIN", "MAIR", "MAKE", "MAKO", "MALE", "MALL", "MALM", "MALT", "MAMA", "MANA", "MANE", "MANO", "MANS", "MANY", "MAPS", "MARA", "MARC", "MARE", "MARK", "MARL", "MARS", "MART", "MASA", "MASH", "MASK", "MASS", "MAST", "MATE", "MATH", "MATS", "MATT", "MAUD", "MAUL", "MAUN", "MAUT", "MAWN", "MAWS", "MAXI", "MAYA", "MAYO", "MAYS", "MAZE", "MAZY", "MEAD", "MEAL", "MEAN", "MEAT", "MEDS", "MEED", "MEEK", "MEET", "MEGA", "MEGS", "MELD", "MELL", "MELS", "MELT", "MEME", "MEMO", "MEMS", "MEND", "MENO", "MENU", "MEOU", "MEOW", "MERC", "MERE", "MERK", "MERL", "MESA", "MESH", "MESS", "META", "METE", "METH", "MEWL", "MEWS", "MEZE", "MHOS", "MIBS", "MICA", "MICE", "MICK", "MICS", "MIDI", "MIDS", "MIEN", "MIFF", "MIGG", "MIGS", "MIKE", "MILD", "MILE", "MILK", "MILL", "MILO", "MILS", "MILT", "MIME", "MINA", "MIND", "MINE", "MINI", "MINK", "MINT", "MINX", "MIPS", "MIRE", "MIRI", "MIRK", "MIRS", "MIRY", "MISE", "MISO", "MISS", "MIST", "MITE", "MITT", "MITY", "MIXT", "MOAN", "MOAS", "MOAT", "MOBS", "MOCK", "MOCS", "MODE", "MODI", "MODS", "MOGS", "MOIL", "MOJO", "MOKE", "MOLA", "MOLD", "MOLE", "MOLL", "MOLS", "MOLT", "MOLY", "MOME", "MOMI", "MOMS", "MONK", "MONO", "MONS", "MONY", "MOOD", "MOOL", "MOON", "MOOR", "MOOS", "MOOT", "MOPE", "MOPS", "MOPY", "MORA", "MORE", "MORN", "MORS", "MORT", "MOSH", "MOSK", "MOSS", "MOST", "MOTE", "MOTH", "MOTS", "MOTT", "MOUE", "MOVE", "MOWN", "MOWS", "MOXA", "MOZO", "MUCH", "MUCK", "MUDS", "MUFF", "MUGG", "MUGS", "MULE", "MULL", "MUMM", "MUMP", "MUMS", "MUMU", "MUNI", "MUNS", "MUON", "MURA", "MURE", "MURK", "MURR", "MUSE", "MUSH", "MUSK", "MUSS", "MUST", "MUTE", "MUTS", "MUTT", "MYCS", "MYNA", "MYTH", "NAAN", "NABE", "NABS", "NADA", "NAFF", "NAGS", "NAIF", "NAIL", "NALA", "NAME", "NANA", "NANS", "NAOI", "NAOS", "NAPA", "NAPE", "NAPS", "NARC", "NARD", "NARK", "NARY", "NAVE", "NAVY", "NAYS", "NAZI", "NEAP", "NEAR", "NEAT", "NEBS", "NECK", "NEED", "NEEM", "NEEP", "NEGS", "NEIF", "NEMA", "NENE", "NEON", "NERD", "NESS", "NEST", "NETS", "NETT", "NEUK", "NEUM", "NEVE", "NEVI", "NEWS", "NEWT", "NEXT", "NIBS", "NICE", "NICK", "NIDE", "NIDI", "NIGH", "NILL", "NILS", "NIMS", "NINE", "NIPA", "NIPS", "NISI", "NITE", "NITS", "NIXE", "NIXY", "NOBS", "NOCK", "NODE", "NODI", "NODS", "NOEL", "NOES", "NOGG", "NOGS", "NOIL", "NOIR", "NOLO", "NOMA", "NOME", "NOMS", "NONA", "NONE", "NOOK", "NOON", "NOPE", "NORI", "NORM", "NOSE", "NOSH", "NOSY", "NOTA", "NOTE", "NOUN", "NOUS", "NOVA", "NOWS", "NOWT", "NUBS", "NUDE", "NUKE", "NULL", "NUMB", "NUNS", "NURD", "NURL", "NUTS", "OAFS", "OAKS", "OAKY", "OARS", "OAST", "OATH", "OATS", "OBAS", "OBES", "OBEY", "OBIA", "OBIS", "OBIT", "OBOE", "OBOL", "OCAS", "ODAH", "ODAS", "ODDS", "ODEA", "ODES", "ODIC", "ODOR", "ODYL", "OFAY", "OFFS", "OGAM", "OGEE", "OGLE", "OGRE", "OHED", "OHIA", "OHMS", "OILS", "OILY", "OINK", "OKAS", "OKAY", "OKEH", "OKES", "OKRA", "OLDS", "OLDY", "OLEA", "OLEO", "OLES", "OLIO", "OLLA", "OMEN", "OMER", "OMIT", "ONCE", "ONES", "ONLY", "ONOS", "ONTO", "ONUS", "ONYX", "OOHS", "OOPS", "OOTS", "OOZE", "OOZY", "OPAH", "OPAL", "OPED", "OPEN", "OPES", "OPTS", "OPUS", "ORAD", "ORAL", "ORBS", "ORBY", "ORCA", "ORCS", "ORDO", "ORES", "ORGY", "ORLE", "ORRA", "ORTS", "ORYX", "ORZO", "OSAR", "OSES", "OSSA", "OTIC", "OTTO", "OUCH", "OUDS", "OUPH", "OURS", "OUST", "OUTS", "OUZO", "OVAL", "OVEN", "OVER", "OVUM", "OWED", "OWES", "OWLS", "OWNS", "OWSE", "OXEN", "OXES", "OXID", "OXIM", "OYER", "OYES", "OYEZ", "PACA", "PACE", "PACK", "PACS", "PACT", "PACY", "PADI", "PADS", "PAGE", "PAID", "PAIK", "PAIL", "PAIN", "PAIR", "PALE", "PALL", "PALM", "PALP", "PALS", "PALY", "PAMS", "PANE", "PANG", "PANS", "PANT", "PAPA", "PAPS", "PARA", "PARD", "PARE", "PARK", "PARR", "PARS", "PART", "PASE", "PASH", "PASS", "PAST", "PATE", "PATH", "PATS", "PATY", "PAVE", "PAWL", "PAWN", "PAWS", "PAYS", "PEAG", "PEAK", "PEAL", "PEAN", "PEAR", "PEAS", "PEAT", "PECH", "PECK", "PECS", "PEDS", "PEED", "PEEK", "PEEL", "PEEN", "PEEP", "PEER", "PEES", "PEGS", "PEHS", "PEIN", "PEKE", "PELE", "PELF", "PELT", "PEND", "PENS", "PENT", "PEON", "PEPO", "PEPS", "PERE", "PERI", "PERK", "PERM", "PERP", "PERT", "PERV", "PESO", "PEST", "PETS", "PEWS", "PFFT", "PFUI", "PHAT", "PHEW", "PHIS", "PHIZ", "PHON", "PHOT", "PHUT", "PIAL", "PIAN", "PIAS", "PICA", "PICE", "PICK", "PICS", "PIED", "PIER", "PIES", "PIGS", "PIKA", "PIKE", "PIKI", "PILE", "PILI", "PILL", "PILY", "PIMA", "PIMP", "PINA", "PINE", "PING", "PINK", "PINS", "PINT", "PINY", "PION", "PIPE", "PIPS", "PIPY", "PIRN", "PISH", "PISO", "PISS", "PITA", "PITH", "PITS", "PITY", "PIXY", "PLAN", "PLAT", "PLAY", "PLEA", "PLEB", "PLED", "PLEW", "PLEX", "PLIE", "PLOD", "PLOP", "PLOT", "PLOW", "PLOY", "PLUG", "PLUM", "PLUS", "POCK", "POCO", "PODS", "POEM", "POET", "POGY", "POIS", "POKE", "POKY", "POLE", "POLL", "POLO", "POLS", "POLY", "POME", "POMO", "POMP", "POMS", "POND", "PONE", "PONG", "PONS", "PONY", "POOD", "POOF", "POOH", "POOL", "POON", "POOP", "POOR", "POOS", "POPE", "POPS", "PORE", "PORK", "PORN", "PORT", "POSE", "POSH", "POST", "POSY", "POTS", "POUF", "POUR", "POUT", "POWS", "POXY", "PRAM", "PRAO", "PRAT", "PRAU", "PRAY", "PREE", "PREP", "PREX", "PREY", "PREZ", "PRIG", "PRIM", "PROA", "PROD", "PROF", "PROG", "PROM", "PROP", "PROS", "PROW", "PSIS", "PSST", "PTUI", "PUBS", "PUCE", "PUCK", "PUDS", "PUFF", "PUGH", "PUGS", "PUJA", "PUKE", "PULA", "PULE", "PULI", "PULL", "PULP", "PULS", "PUMA", "PUMP", "PUNA", "PUNG", "PUNK", "PUNS", "PUNT", "PUNY", "PUPA", "PUPS", "PUPU", "PURE", "PURI", "PURL", "PURR", "PURS", "PUSH", "PUSS", "PUTS", "PUTT", "PUTZ", "PYAS", "PYES", "PYIC", "PYIN", "PYRE", "PYRO", "QADI", "QAID", "QATS", "QOPH", "QUAD", "QUAG", "QUAI", "QUAY", "QUEY", "QUID", "QUIN", "QUIP", "QUIT", "QUIZ", "QUOD", "RACE", "RACK", "RACY", "RADS", "RAFF", "RAFT", "RAGA", "RAGE", "RAGG", "RAGI", "RAGS", "RAIA", "RAID", "RAIL", "RAIN", "RAIS", "RAJA", "RAKE", "RAKI", "RAKU", "RALE", "RAMI", "RAMP", "RAMS", "RAND", "RANG", "RANI", "RANK", "RANT", "RAPE", "RAPS", "RAPT", "RARE", "RASE", "RASH", "RASP", "RATE", "RATH", "RATO", "RATS", "RAVE", "RAWS", "RAYA", "RAYS", "RAZE", "RAZZ", "READ", "REAL", "REAM", "REAP", "REAR", "REBS", "RECK", "RECS", "REDD", "REDE", "REDO", "REDS", "REED", "REEF", "REEK", "REEL", "REES", "REFS", "REFT", "REGS", "REIF", "REIN", "REIS", "RELY", "REMS", "REND", "RENT", "REPO", "REPP", "REPS", "RESH", "REST", "RETE", "RETS", "REVS", "RHEA", "RHOS", "RHUS", "RIAL", "RIAS", "RIBS", "RICE", "RICH", "RICK", "RIDE", "RIDS", "RIEL", "RIFE", "RIFF", "RIFS", "RIFT", "RIGS", "RILE", "RILL", "RIME", "RIMS", "RIMY", "RIND", "RING", "RINK", "RINS", "RIOT", "RIPE", "RIPS", "RISE", "RISK", "RITE", "RITZ", "RIVE", "ROAD", "ROAM", "ROAN", "ROAR", "ROBE", "ROBS", "ROCK", "ROCS", "RODE", "RODS", "ROES", "ROIL", "ROLE", "ROLF", "ROLL", "ROMP", "ROMS", "ROOD", "ROOF", "ROOK", "ROOM", "ROOT", "ROPE", "ROPY", "ROSE", "ROSY", "ROTA", "ROTE", "ROTI", "ROTL", "ROTO", "ROTS", "ROUE", "ROUP", "ROUT", "ROUX", "ROVE", "ROWS", "RUBE", "RUBS", "RUBY", "RUCK", "RUDD", "RUDE", "RUED", "RUER", "RUES", "RUFF", "RUGA", "RUGS", "RUIN", "RULE", "RULY", "RUMP", "RUMS", "RUNE", "RUNG", "RUNS", "RUNT", "RUSE", "RUSH", "RUSK", "RUST", "RUTH", "RUTS", "RYAS", "RYES", "RYKE", "RYND", "RYOT", "SABE", "SABS", "SACK", "SACS", "SADE", "SADI", "SAFE", "SAGA", "SAGE", "SAGO", "SAGS", "SAGY", "SAID", "SAIL", "SAIN", "SAKE", "SAKI", "SALE", "SALL", "SALP", "SALS", "SALT", "SAME", "SAMP", "SAND", "SANE", "SANG", "SANK", "SANS", "SAPS", "SARD", "SARI", "SARK", "SASH", "SASS", "SATE", "SATI", "SAUL", "SAVE", "SAWN", "SAWS", "SAYS", "SCAB", "SCAD", "SCAG", "SCAM", "SCAN", "SCAR", "SCAT", "SCOP", "SCOT", "SCOW", "SCRY", "SCUD", "SCUM", "SCUP", "SCUT", "SEAL", "SEAM", "SEAR", "SEAS", "SEAT", "SECS", "SECT", "SEED", "SEEK", "SEEL", "SEEM", "SEEN", "SEEP", "SEER", "SEES", "SEGO", "SEGS", "SEIF", "SEIS", "SELF", "SELL", "SELS", "SEME", "SEMI", "SEND", "SENE", "SENT", "SEPT", "SERA", "SERE", "SERF", "SERS", "SETA", "SETS", "SETT", "SEWN", "SEWS", "SEXT", "SEXY", "SHAD", "SHAG", "SHAH", "SHAM", "SHAT", "SHAW", "SHAY", "SHEA", "SHED", "SHES", "SHEW", "SHIM", "SHIN", "SHIP", "SHIT", "SHIV", "SHMO", "SHOD", "SHOE", "SHOG", "SHOO", "SHOP", "SHOT", "SHOW", "SHRI", "SHUL", "SHUN", "SHUT", "SHWA", "SIAL", "SIBB", "SIBS", "SICE", "SICK", "SICS", "SIDE", "SIDH", "SIFT", "SIGH", "SIGN", "SIKA", "SIKE", "SILD", "SILK", "SILL", "SILO", "SILT", "SIMA", "SIMP", "SIMS", "SINE", "SING", "SINH", "SINK", "SINS", "SIPE", "SIPS", "SIRE", "SIRS", "SITE", "SITH", "SITS", "SIZE", "SIZY", "SKAG", "SKAS", "SKAT", "SKEE", "SKEG", "SKEP", "SKEW", "SKID", "SKIM", "SKIN", "SKIP", "SKIS", "SKIT", "SKUA", "SLAB", "SLAG", "SLAM", "SLAP", "SLAT", "SLAW", "SLAY", "SLED", "SLEW", "SLID", "SLIM", "SLIP", "SLIT", "SLOB", "SLOE", "SLOG", "SLOP", "SLOT", "SLOW", "SLUB", "SLUE", "SLUG", "SLUM", "SLUR", "SLUT", "SMEW", "SMIT", "SMOG", "SMUG", "SMUT", "SNAG", "SNAP", "SNAW", "SNED", "SNIB", "SNIP", "SNIT", "SNOB", "SNOG", "SNOT", "SNOW", "SNUB", "SNUG", "SNYE", "SOAK", "SOAP", "SOAR", "SOBA", "SOBS", "SOCA", "SOCK", "SODA", "SODS", "SOFA", "SOFT", "SOIL", "SOJA", "SOKE", "SOLA", "SOLD", "SOLE", "SOLI", "SOLO", "SOLS", "SOMA", "SOME", "SOMS", "SONE", "SONG", "SONS", "SOOK", "SOON", "SOOT", "SOPH", "SOPS", "SORA", "SORB", "SORD", "SORE", "SORI", "SORN", "SORT", "SOTH", "SOTS", "SOUK", "SOUL", "SOUP", "SOUR", "SOUS", "SOWN", "SOWS", "SOYA", "SOYS", "SPAE", "SPAM", "SPAN", "SPAR", "SPAS", "SPAT", "SPAY", "SPAZ", "SPEC", "SPED", "SPEW", "SPIC", "SPIK", "SPIN", "SPIT", "SPIV", "SPOT", "SPRY", "SPUD", "SPUE", "SPUN", "SPUR", "SRIS", "STAB", "STAG", "STAR", "STAT", "STAW", "STAY", "STEM", "STEP", "STET", "STEW", "STEY", "STIR", "STOA", "STOB", "STOP", "STOT", "STOW", "STUB", "STUD", "STUM", "STUN", "STYE", "SUBA", "SUBS", "SUCH", "SUCK", "SUDD", "SUDS", "SUED", "SUER", "SUES", "SUET", "SUGH", "SUIT", "SUKS", "SULK", "SULU", "SUMO", "SUMP", "SUMS", "SUNG", "SUNK", "SUNN", "SUNS", "SUPE", "SUPS", "SUQS", "SURA", "SURD", "SURE", "SURF", "SUSS", "SWAB", "SWAG", "SWAM", "SWAN", "SWAP", "SWAT", "SWAY", "SWIG", "SWIM", "SWOB", "SWOP", "SWOT", "SWUM", "SYBO", "SYCE", "SYKE", "SYLI", "SYNC", "SYNE", "SYPH", "TABS", "TABU", "TACE", "TACH", "TACK", "TACO", "TACT", "TADS", "TAEL", "TAGS", "TAHR", "TAIL", "TAIN", "TAKA", "TAKE", "TALA", "TALC", "TALE", "TALI", "TALK", "TALL", "TAME", "TAMP", "TAMS", "TANG", "TANK", "TANS", "TAOS", "TAPA", "TAPE", "TAPS", "TARE", "TARN", "TARO", "TARP", "TARS", "TART", "TASK", "TASS", "TATE", "TATS", "TAUS", "TAUT", "TAVS", "TAWS", "TAXA", "TAXI", "TEAK", "TEAL", "TEAM", "TEAR", "TEAS", "TEAT", "TECH", "TEDS", "TEED", "TEEL", "TEEM", "TEEN", "TEES", "TEFF", "TEGG", "TEGS", "TELA", "TELE", "TELL", "TELS", "TEMP", "TEND", "TENS", "TENT", "TEPA", "TERM", "TERN", "TEST", "TETH", "TETS", "TEWS", "TEXT", "THAE", "THAN", "THAT", "THAW", "THEE", "THEM", "THEN", "THEW", "THEY", "THIN", "THIO", "THIR", "THIS", "THOU", "THRO", "THRU", "THUD", "THUG", "THUS", "TICK", "TICS", "TIDE", "TIDY", "TIED", "TIER", "TIES", "TIFF", "TIKE", "TIKI", "TILE", "TILL", "TILS", "TILT", "TIME", "TINE", "TING", "TINS", "TINT", "TINY", "TIPI", "TIPS", "TIRE", "TIRL", "TIRO", "TITI", "TITS", "TIVY", "TOAD", "TOBY", "TODS", "TODY", "TOEA", "TOED", "TOES", "TOFF", "TOFT", "TOFU", "TOGA", "TOGS", "TOIL", "TOIT", "TOKE", "TOLA", "TOLD", "TOLE", "TOLL", "TOLU", "TOMB", "TOME", "TOMS", "TONE", "TONG", "TONS", "TONY", "TOOK", "TOOL", "TOOM", "TOON", "TOOT", "TOPE", "TOPH", "TOPI", "TOPO", "TOPS", "TORA", "TORC", "TORE", "TORI", "TORN", "TORO", "TORR", "TORS", "TORT", "TORY", "TOSH", "TOSS", "TOST", "TOTE", "TOTS", "TOUR", "TOUT", "TOWN", "TOWS", "TOWY", "TOYO", "TOYS", "TRAD", "TRAM", "TRAP", "TRAY", "TREE", "TREF", "TREK", "TRES", "TRET", "TREY", "TRIG", "TRIM", "TRIO", "TRIP", "TROD", "TROG", "TROP", "TROT", "TROW", "TROY", "TRUE", "TRUG", "TSAR", "TSKS", "TUBA", "TUBE", "TUBS", "TUCK", "TUFA", "TUFF", "TUFT", "TUGS", "TUIS", "TULE", "TUMP", "TUNA", "TUNE", "TUNG", "TUNS", "TUPS", "TURD", "TURF", "TURK", "TURN", "TUSH", "TUSK", "TUTS", "TUTU", "TWAE", "TWAS", "TWAT", "TWEE", "TWIG", "TWIN", "TWIT", "TWOS", "TYEE", "TYER", "TYES", "TYIN", "TYKE", "TYNE", "TYPE", "TYPO", "TYPP", "TYPY", "TYRE", "TYRO", "TZAR", "UDON", "UDOS", "UGHS", "UGLY", "UKES", "ULAN", "ULNA", "ULUS", "ULVA", "UMBO", "UMPS", "UNAI", "UNAU", "UNBE", "UNCI", "UNCO", "UNDE", "UNDO", "UNDY", "UNIT", "UNTO", "UPAS", "UPBY", "UPDO", "UPON", "URBS", "URDS", "UREA", "URGE", "URIC", "URNS", "URPS", "URSA", "URUS", "USED", "USER", "USES", "UTAS", "UTES", "UVEA", "VACS", "VAGI", "VAIL", "VAIN", "VAIR", "VALE", "VAMP", "VANE", "VANG", "VANS", "VARA", "VARS", "VARY", "VASA", "VASE", "VAST", "VATS", "VATU", "VAUS", "VAVS", "VAWS", "VEAL", "VEEP", "VEER", "VEES", "VEIL", "VEIN", "VELA", "VELD", "VENA", "VEND", "VENT", "VERA", "VERB", "VERT", "VERY", "VEST", "VETO", "VETS", "VEXT", "VIAL", "VIBE", "VICE", "VIDE", "VIDS", "VIED", "VIER", "VIES", "VIEW", "VIGA", "VIGS", "VILE", "VILL", "VIMS", "VINA", "VINE", "VINO", "VINY", "VIOL", "VIRL", "VISA", "VISE", "VITA", "VIVA", "VIVE", "VOES", "VOID", "VOLE", "VOLT", "VOTE", "VOWS", "VROW", "VUGG", "VUGH", "VUGS", "WABS", "WACK", "WADE", "WADI", "WADS", "WADY", "WAES", "WAFF", "WAFT", "WAGE", "WAGS", "WAIF", "WAIL", "WAIN", "WAIR", "WAIT", "WAKE", "WALE", "WALK", "WALL", "WALY", "WAME", "WAND", "WANE", "WANK", "WANS", "WANT", "WANY", "WAPS", "WARD", "WARE", "WARK", "WARM", "WARN", "WARP", "WARS", "WART", "WARY", "WASH", "WASP", "WAST", "WATS", "WATT", "WAUK", "WAUL", "WAUR", "WAVE", "WAVY", "WAWL", "WAWS", "WAXY", "WAYS", "WEAK", "WEAL", "WEAN", "WEAR", "WEBS", "WEDS", "WEED", "WEEK", "WEEL", "WEEN", "WEEP", "WEER", "WEES", "WEET", "WEFT", "WEIR", "WEKA", "WELD", "WELL", "WELT", "WEND", "WENS", "WENT", "WEPT", "WERE", "WERT", "WEST", "WETS", "WHAM", "WHAP", "WHAT", "WHEE", "WHEN", "WHET", "WHEW", "WHEY", "WHID", "WHIG", "WHIM", "WHIN", "WHIP", "WHIR", "WHIT", "WHIZ", "WHOA", "WHOM", "WHOP", "WHUP", "WHYS", "WICH", "WICK", "WIDE", "WIFE", "WIGS", "WILD", "WILE", "WILL", "WILT", "WILY", "WIMP", "WIND", "WINE", "WING", "WINK", "WINO", "WINS", "WINY", "WIPE", "WIRE", "WIRY", "WISE", "WISH", "WISP", "WISS", "WIST", "WITE", "WITH", "WITS", "WIVE", "WOAD", "WOES", "WOGS", "WOKE", "WOKS", "WOLD", "WOLF", "WOMB", "WONK", "WONS", "WONT", "WOOD", "WOOF", "WOOL", "WOOS", "WOPS", "WORD", "WORE", "WORK", "WORM", "WORN", "WORT", "WOST", "WOTS", "WOVE", "WOWS", "WRAP", "WREN", "WRIT", "WUSS", "WYCH", "WYES", "WYLE", "WYND", "WYNN", "WYNS", "WYTE", "XYST", "YACK", "YAFF", "YAGI", "YAGS", "YAKS", "YALD", "YAMS", "YANG", "YANK", "YAPS", "YARD", "YARE", "YARN", "YAUD", "YAUP", "YAWL", "YAWN", "YAWP", "YAWS", "YAYS", "YEAH", "YEAN", "YEAR", "YEAS", "YECH", "YEGG", "YELD", "YELK", "YELL", "YELP", "YENS", "YEPS", "YERK", "YETI", "YETT", "YEUK", "YEWS", "YIDS", "YILL", "YINS", "YIPE", "YIPS", "YIRD", "YIRR", "YLEM", "YOBS", "YOCK", "YODH", "YODS", "YOGA", "YOGH", "YOGI", "YOKE", "YOKS", "YOLK", "YOND", "YONI", "YORE", "YOUR", "YOUS", "YOWE", "YOWL", "YOWS", "YUAN", "YUCA", "YUCH", "YUCK", "YUGA", "YUKS", "YULE", "YUPS", "YURT", "YUTZ", "YWIS", "ZAGS", "ZANY", "ZAPS", "ZARF", "ZEAL", "ZEBU", "ZEDS", "ZEES", "ZEIN", "ZEKS", "ZEPS", "ZERK", "ZERO", "ZEST", "ZETA", "ZIGS", "ZILL", "ZINC", "ZINE", "ZING", "ZINS", "ZIPS", "ZITI", "ZITS", "ZOEA", "ZOIC", "ZONA", "ZONE", "ZONK", "ZOOM", "ZOON", "ZOOS", "ZORI", "ZOUK", "ZYME"];
const COMMON_WORDS = ["MEME", "WEEN", "MEOW", "NEEM", "ENOW", "MEMO", "MOME", "NENE", "MENO", "MIME", "MOWN", "NOME", "OMEN", "WINE", "MIEN", "MINE", "NEON", "NONE", "MOMI", "MONO", "MOON", "NINE", "WINO", "NOON", "EMMY", "EYEN", "EYNE", "MINI", "WHEE", "WHEW", "YOWE", "HEME", "COME", "FEME", "HEWN", "HOWE", "WHEN", "WYNN", "CONE", "EMIC", "HOME", "IMMY", "MEZE", "MICE", "MONY", "ONCE", "TWEE", "WEET", "WHOM", "WINY", "CINE", "HONE", "MEET", "METE", "NICE", "TEEM", "WEEL", "WHIM", "WIFE", "CONN", "COON", "HOMO", "MEWL", "NEWT", "TEEN", "WENT", "WHIN", "WOOF", "YONI", "CION", "COIN", "CONI", "FINE", "ICON", "LOWE", "MOTE", "NEIF", "OOZE", "TOME", "WEED", "WITE", "ZONE", "BEEN", "BENE", "CYME", "DEEM", "DEME", "EMIT", "ITEM", "LWEI", "MEED", "MITE", "MOLE", "MOZO", "NOTE", "NOWT", "TIME", "TONE", "TOWN", "WHEY", "WILE", "WONT", "ZEIN", "ZINE", "ZOOM", "AWEE", "CHEW", "COWY", "DENE", "ECHE", "EMEU", "ENOL", "FINO", "FOIN", "INFO", "LENO", "LIME", "LONE", "LOWN", "MILE", "MOOT", "NEED", "NITE", "NOEL", "OLEO", "OWED", "TINE", "TOOM", "TWIN", "WEND", "WOMB", "WOOL", "ZOON", "BONE", "DEMO", "DOME", "EBON", "EIDE", "GENE", "LIEN", "LINE", "LOOM", "MEND", "MINT", "MODE", "MOOL", "OBOE", "OGEE", "OMIT", "ONTO", "TOON", "WAME", "WEEK", "WIDE", "ANEW", "BINE", "BOOM", "CHOW", "CONY", "DIME", "DONE", "DOWN", "ECHO", "EVEN", "HOMY", "HYMN", "IDEM", "INTO", "LIMN", "LIMO", "LOON", "MEEK", "MENU", "MEOU", "MILO", "MOIL", "MOUE", "MUMM", "NEUM", "NEVE", "NODE", "NOLO", "TYEE", "WANE", "WEAN", "WOOD", "WOVE", "WYTE", "ZYME", "AMEN", "BOON", "CETE", "COCO", "DENI", "DINE", "DOOM", "EELY", "GONE", "GOWN", "INTI", "KEEN", "KNEE", "KNEW", "LINN", "LINO", "LION", "LOIN", "MANE", "MAWN", "MEAN", "MOOD", "MOVE", "NAME", "NEMA", "NIDE", "NOIL", "OLIO", "OYEZ", "VIEW", "WICH", "WIND", "WIVE", "WOKE", "WYLE", "AEON", "AMIE", "AMMO", "CHON", "CLEW", "COHO", "ELMY", "EPEE", "FICE", "GIEN", "HOWF", "MIND", "MODI", "MOKE", "MUON", "OVEN", "THEE", "THEW", "TOWY", "TYNE", "WEEP", "WHET", "WING", "YLEM", "CENT", "CHIN", "COOF", "COTE", "DEWY", "DINO", "EYED", "FEET", "FETE", "GOON", "HEEL", "IMAM", "IMID", "INCH", "KENO", "KNOW", "MAIM", "MANO", "METH", "MIDI", "MIKE", "MOAN", "MUNI", "NEVI", "NODI", "NOMA", "NOUN", "OOZY", "THEM", "VEIN", "VINE", "WAIN", "WEFT", "WONK", "YETI", "YOWL", "AMIN", "ANON", "CEDE", "CITE", "COIF", "COLE", "COWL", "DEMY", "EMYD", "ETIC", "EWER", "FEEL", "FICO", "FIEF", "FIFE", "FLEE", "FLEW", "FOCI", "FOHN", "HEBE", "HELM", "HENT", "HOOF", "KINE", "MAIN", "MINA", "MITY", "MOLY", "MONK", "NEEP", "NIDI", "NONA", "OBEY", "PEEN", "THEN", "TONY", "TOYO", "WEER", "WERE", "WHIZ", "WILY", "WINK", "BEEF", "CEIL", "COOT", "DENY", "DYNE", "FEEB", "HEED", "HELO", "HOLE", "HOWL", "KIWI", "LICE", "LIMY", "MERE", "MIFF", "MINK", "MOPE", "MOTH", "NAOI", "NOOK", "ONLY", "POEM", "POME", "TINY", "TYIN", "VINO", "WHIT", "WIPE", "WITH", "WYCH", "WYND", "YECH", "ZINC", "ZOIC", "BICE", "BONY", "BOYO", "CLON", "CODE", "COED", "COMB", "COOL", "DECO", "ELHI", "ERNE", "EWES", "FEED", "FLOE", "FLOW", "FOWL", "FYCE", "GHEE", "HEIL", "HOLM", "HOOT", "IKON", "INIA", "INLY", "KINO", "LEET", "LINY", "LOCO", "NOPE", "OILY", "OINK", "OPEN", "OTIC", "PEON", "PONE", "QUIN", "TEEL", "TELE", "WEES", "WELT", "WIMP", "WOLF", "WORE", "WREN", "ACME", "AWNY", "BEET", "CAME", "CEDI", "COIL", "DHOW", "DICE", "EMES", "ENVY", "EXON", "FILE", "FONT", "FOOT", "HINT", "HOED", "ICED", "INBY", "LIEF", "LIFE", "LOCI", "MACE", "MELT", "MEWS", "MORE", "NETT", "OHED", "OMER", "OXEN", "PEIN", "PINE", "POMO", "SEEM", "SEME", "SMEW", "TENT", "THIN", "THIO", "TOTE", "WANY", "WEIR", "WELL", "WIRE", "WORM", "YAWN", "YEAN", "YOND", "ACNE", "AHEM", "BLEW", "BOHO", "CANE", "CHEF", "COVE", "DEET", "EMIR", "ESNE", "FEND", "FEOD", "FILM", "FOOL", "FUME", "GEEZ", "HAEM", "HAME", "HIDE", "HIED", "HOBO", "LENT", "LOOF", "MANY", "MAYO", "MELL", "MEMS", "MIRE", "MOTT", "MYNA", "NEWS", "NIXE", "OWES", "OWSE", "POON", "QUEY", "RIME", "SEEN", "SENE", "SEWN", "TEED", "TOLE", "TWIT", "WENS", "WHAM", "WHID", "WOES", "WORN", "WOWS", "YOKE", "BENT", "BIZE", "CAMO", "CHEZ", "CHIC", "COKE", "COMA", "COZY", "DEFI", "DELE", "DOZE", "ENUF", "FAME", "FILO", "FOIL", "HAEN", "HILI", "HOOD", "HOVE", "HWAN", "HYTE", "IMPI", "JEON", "KEEF", "LEWD", "LITE", "MINX", "MITT", "MOLT", "MOOR", "MORN", "MOWS", "NECK", "NORM", "ODIC", "OTTO", "OXIM", "PION", "REIN", "ROOM", "SOME", "THEY", "TILE", "TOOT", "UNCO", "VICE", "WELD", "WHIG", "WHOA", "WILT", "WISE", "YOGI", "AYIN", "BITE", "BLOW", "BOLE", "BOWL", "BOZO", "CEPE", "DENT", "DOTE", "ECHT", "EONS", "ETCH", "FANE", "FAWN", "FOND", "FOOD", "GLEE", "HIND", "HIVE", "HOKE", "HONG", "HOWK", "LOBE", "LOOT", "MAZE", "MELD", "MICA", "MILT", "MISE", "MOCK", "MOJO", "MOLL", "MOMS", "MUTE", "MYTH", "NOES", "NOSE", "NOWS", "OKEH", "ONES", "OWNS", "SEMI", "SNOW", "SONE", "SOWN", "SWIM", "TECH", "TEND", "TINT", "TOED", "TOIT", "TOMB", "TOOL", "TWAE", "UNCI", "VINY", "WICK", "WILL", "WONS", "WOOS", "ZITI", "ALEE", "BILE", "BOOT", "CAIN", "CIAO", "CITY", "CLOY", "COFF", "COLY", "CONK", "COOK", "DEED", "DIET", "DITE", "DOLE", "EDIT", "EERY", "EXEC", "EYER", "EYRE", "FIDO", "FIND", "FIVE", "FLEY", "FOAM", "FOZY", "GENT", "GOOF", "HETH", "HIKE", "IFFY", "INKY", "INRO", "IRON", "KEET", "LECH", "LEND", "LINT", "LODE", "LOTI", "MATE", "MEAT", "META", "MICK", "MILL", "MIRI", "MONS", "MOOS", "MULE", "NIGH", "NOCK", "NOIR", "NOMS", "NORI", "PHEW", "SINE", "TAME", "TEAM", "TIDE", "TIED", "TITI", "TOIL", "TUNE", "WAIF", "WALE", "WAWL", "WEAL", "WINS", "WOLD", "ZOEA", "ALME", "ANTE", "BEND", "BINT", "BODE", "BOLO", "BOMB", "CERE", "CLEF", "COPE", "CREW", "DEIL", "DELI", "DIEL", "EDGE", "ETNA", "ETUI", "FANO", "GEED", "GITE", "GLEN", "GLOW", "HEFT", "HEMP", "HOLY", "HONK", "HOOK", "IDLE", "IWIS", "JINN", "JOIN", "KEEL", "KIEF", "LAME", "LEEK", "LEKE", "LIED", "LILO", "LIMB", "LOBO", "LOGE", "LUNE", "MALE", "MEAL", "MISO", "MOLD", "MOPY", "NEAT", "NICK", "NILL", "NIMS", "OBIT", "OBOL", "OGLE", "OHIA", "ONOS", "OUZO", "SOON", "TOEA", "TWIG", "VENT", "VETO", "VOTE", "WANT", "WILD", "YETT", "YIPE", "ALOE", "ALOW", "ATOM", "AWED", "AWOL", "AZON", "BEAM", "BEMA", "BIDE", "BLIN", "BOIL", "BOOB", "CHIT", "COFT", "COMP", "DEFY", "DINT", "DOIT", "EDDO", "ELAN", "EPIC", "EYES", "FAIN", "GLOM", "HERE", "HOPE", "INNS", "IONS", "ITCH", "KENT", "KETO", "LANE", "LAWN", "LEAN", "LEVO", "LIEU", "LOCH", "LOVE", "MABE", "MALM", "MERC", "MILD", "MOAT", "NAIF", "OLEA", "OYER", "PICE", "PONY", "TEFF", "TOKE", "TONG", "UNBE", "UNTO", "VOLE", "WADE"];
const WORD_LENGTH = 4;

const CORRECT = 'G';
const INCORRECT = 'B';
const WRONG_SPOT = 'Y';

// Calculate difference pattern between guess and answer
function calculateDifference(guess, answer) {
  guess = guess.toUpperCase();
  answer = answer.toUpperCase();

  if (guess.length !== WORD_LENGTH || answer.length !== WORD_LENGTH) {
    return '';
  }

  let result = Array(WORD_LENGTH).fill(INCORRECT);
  let answerUsed = Array(WORD_LENGTH).fill(false);

  // First pass: mark correct positions (green)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === answer[i]) {
      result[i] = CORRECT;
      answerUsed[i] = true;
    }
  }

  // Second pass: mark wrong positions (yellow)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === CORRECT) continue;

    for (let j = 0; j < WORD_LENGTH; j++) {
      if (!answerUsed[j] && guess[i] === answer[j]) {
        result[i] = WRONG_SPOT;
        answerUsed[j] = true;
        break;
      }
    }
  }

  return result.join('');
}

// Check if word matches pattern
function matchesPattern(word, guess, pattern) {
  return calculateDifference(guess, word) === pattern.toUpperCase();
}

// Filter words by pattern
function filterWords(words, guess, pattern) {
  return words.filter(w => matchesPattern(w, guess, pattern));
}

// Calculate expected remaining possibilities (entropy-based)
function expectedRemaining(guess, possibleAnswers) {
  const patternCounts = new Map();

  for (const answer of possibleAnswers) {
    const pattern = calculateDifference(guess, answer);
    patternCounts.set(pattern, (patternCounts.get(pattern) || 0) + 1);
  }

  const total = possibleAnswers.length;
  let expected = 0;

  for (const count of patternCounts.values()) {
    const probability = count / total;
    expected += probability * count;
  }

  return expected;
}

// Get letter frequency scores for position and overall
function getLetterScores(words) {
  const scores = new Map();

  for (let c = 'A'.charCodeAt(0); c <= 'Z'.charCodeAt(0); c++) {
    scores.set(String.fromCharCode(c), Array(WORD_LENGTH + 1).fill(0));
  }

  for (const word of words) {
    const chars = word.toUpperCase().split('');
    const seen = new Set();

    for (let i = 0; i < chars.length; i++) {
      const counts = scores.get(chars[i]);
      if (counts) {
        counts[i]++;
        if (!seen.has(chars[i])) {
          counts[WORD_LENGTH]++;
          seen.add(chars[i]);
        }
      }
    }
  }

  return scores;
}

// Score word by letter frequency (prefer words with common letters)
function scoreWordByLetters(word, letterScores) {
  const chars = word.toUpperCase().split('');
  let score = 0;
  const usedLetters = new Set();

  for (let i = 0; i < chars.length; i++) {
    const counts = letterScores.get(chars[i]);
    if (counts) {
      if (!usedLetters.has(chars[i])) {
        score += counts[i] * 3;  // Position bonus
        score += counts[WORD_LENGTH] * 2;  // Overall frequency
        usedLetters.add(chars[i]);
      }
    }
  }

  return score;
}

// Sort words by letter frequency
function sortByLetterFrequency(words, letterScores) {
  const scored = words.map(w => ({ word: w, score: scoreWordByLetters(w, letterScores) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.map(s => s.word);
}

// Get best guesses using entropy-based scoring
function getBestGuesses(possibleAnswers, guessesMade = 0) {
  if (possibleAnswers.length === 0) return [];

  // If only a few answers left, return them directly
  if (possibleAnswers.length <= 2) {
    return possibleAnswers.map(word => ({
      word: word,
      average: guessesMade + possibleAnswers.length / 2,
      wrong: 0
    }));
  }

  const letterScores = getLetterScores(possibleAnswers);

  // Candidate guesses: all words sorted by letter frequency
  const sortedCandidates = sortByLetterFrequency(ALL_WORDS, letterScores);

  // Score top candidates by expected remaining
  const results = [];
  const numCandidates = Math.min(100, sortedCandidates.length);

  for (let i = 0; i < numCandidates; i++) {
    const guess = sortedCandidates[i];
    const expected = expectedRemaining(guess, possibleAnswers);

    // Calculate average guesses estimate
    const avgGuesses = guessesMade + 1 + (expected / possibleAnswers.length);

    results.push({
      word: guess,
      average: avgGuesses,
      wrong: 0
    });
  }

  // Sort by expected remaining (lower is better)
  results.sort((a, b) => a.average - b.average);

  return results.slice(0, 10);
}

// Filter words with multiple constraints
function filterWordsMulti(words, guesses) {
  let filtered = [...words];

  for (const { word, pattern } of guesses) {
    filtered = filterWords(filtered, word, pattern);
  }

  return filtered;
}

// Check if word is valid
function isValidWord(word) {
  return ALL_WORDS.includes(word.toUpperCase());
}

// Get word length
function getWordLength() {
  return WORD_LENGTH;
}

// Get all words
function getAllWords() {
  return ALL_WORDS;
}

// Get common words
function getCommonWords() {
  return COMMON_WORDS;
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calculateDifference,
    matchesPattern,
    filterWords,
    getBestGuesses,
    filterWordsMulti,
    isValidWord,
    getWordLength,
    getAllWords,
    getCommonWords,
    ALL_WORDS,
    COMMON_WORDS,
    WORD_LENGTH
  };
}

// Browser global
if (typeof window !== 'undefined') {
  window.WordleSolver4 = {
    calculateDifference,
    matchesPattern,
    filterWords,
    getBestGuesses,
    filterWordsMulti,
    isValidWord,
    getWordLength,
    getAllWords,
    getCommonWords,
    ALL_WORDS,
    COMMON_WORDS,
    WORD_LENGTH
  };
}
