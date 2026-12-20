'use strict';
(() => {
const api = window.clipboardLine;
const root = document.getElementById('app');
const overlays = document.getElementById('overlay-root');
const KINDS = ['image','text','link'];
const TITLES = {image:'Images',text:'Texts',link:'Links'};
const SYMBOLS = {image:'▧',text:'≡',link:'↗'};
const DEFAULT_KEYS = {
 library:'L',previous:'ArrowLeft',next:'ArrowRight',up:'ArrowUp',down:'ArrowDown',first:'Ctrl+ArrowLeft',last:'Ctrl+ArrowRight',
 previousPage:'Alt+ArrowLeft',nextPage:'Alt+ArrowRight',copy:'Ctrl+C',paste:'Ctrl+Enter',selectAll:'Ctrl+A',pin:'P',pinnedOnly:'F',
 preview:'Space',close:'Escape',switchShelf:'Tab',toggleShelves:'Ctrl+Shift+B',export:'Ctrl+Shift+E',trash:'Delete',remove:'S',undo:'Backspace',
 toggleLinks:'Shift+L',toggleTexts:'Shift+T',toggleImages:'Shift+I',folder:'Shift+P',name:'Alt+P',tag:'Ctrl+Shift+T',search:'Shift+S',
 librarySearch:'Ctrl+F',allTypes:'Ctrl+0',images:'Ctrl+1',texts:'Ctrl+2',links:'Ctrl+3',open:'Ctrl+O',edit:'E',copyOCR:'Ctrl+Shift+C',actions:'Ctrl+K',markup:'M',crop:'C',
 select:'V',pen:'B',marker:'H',rectangle:'R',ellipse:'O',arrow:'A',line:'D',annotationText:'T',finishEditing:'Ctrl+Enter',
 focusNextPane:'F6',focusPreviousPane:'Shift+F6',undoTrash:'Ctrl+Z',newNote:'Ctrl+N',newFolder:'Ctrl+Shift+N',
 extendPrevious:'Shift+ArrowLeft',extendNext:'Shift+ArrowRight',extendUp:'Shift+ArrowUp',extendDown:'Shift+ArrowDown',
 saveImageFile:'Ctrl+S',saveImageFileAs:'Ctrl+Shift+S',outputMenu:'Ctrl+E',
 select1:'1',select2:'2',select3:'3',select4:'4',select5:'5',select6:'6',select7:'7',select8:'8',select9:'9'
};
const ACTION_TITLES = {library:'Open Library',previous:'Previous item',next:'Next item',up:'Move up',down:'Move down',first:'First item',last:'Last item',previousPage:'Previous page',nextPage:'Next page',copy:'Copy',paste:'Paste into previous app',selectAll:'Select all',pin:'Pin',pinnedOnly:'Show pinned items',preview:'Preview',close:'Close',switchShelf:'Switch shelf',toggleShelves:'Toggle all shelves',export:'Export copies',trash:'Move to Trash',remove:'Take down',undo:'Undo take down',toggleLinks:'Toggle Links',toggleTexts:'Toggle Texts',toggleImages:'Toggle Images',folder:'Pin to folder',name:'Name and pin',tag:'Add tags',search:'Search shelves',librarySearch:'Search Library',allTypes:'All types',images:'Images',texts:'Texts',links:'Links',open:'Open in browser',edit:'Edit text',copyOCR:'Copy text from image',actions:'Actions',markup:'Image markup',crop:'Crop image',select:'Select annotation',pen:'Pen',marker:'Marker',rectangle:'Rectangle',ellipse:'Ellipse',arrow:'Arrow',line:'Line',annotationText:'Text annotation'};
Object.assign(ACTION_TITLES,{focusNextPane:'Focus next pane',focusPreviousPane:'Focus previous pane',undoTrash:'Undo Move to Trash',newNote:'New note',newFolder:'New folder',finishEditing:'Finish editing',extendPrevious:'Select previous item',extendNext:'Select next item',extendUp:'Extend selection up',extendDown:'Extend selection down',saveImageFile:'Save image to file',saveImageFileAs:'Save image as…',outputMenu:'Export menu',...Object.fromEntries(Array.from({length:9},(_,index)=>['select'+(index+1),'Select item '+(index+1)]))});
const DEFAULT_ALIASES={copy:['Enter'],pin:['Ctrl+P'],pinnedOnly:['Ctrl+Shift+F'],switchShelf:['Shift+Tab'],focusNextPane:['Ctrl+Tab'],focusPreviousPane:['Ctrl+Shift+Tab']};
const OUTPUT_KEYS=['saveImageFile','saveImageFileAs','outputMenu'];
const MARKUP_TOOLS={select:'select',pen:'pen',marker:'marker',rectangle:'rectangle',ellipse:'ellipse',arrow:'arrow',line:'line',annotationText:'text'};
const TR = {'Images':'Görseller','Texts':'Metinler','Links':'Linkler','Library':'Kütüphane','Open Library':'Kütüphaneyi aç','Settings':'Ayarlar','Actions':'Eylemler','Search':'Ara','Search shelves':'Askılarda ara','Search Library':'Kütüphanede ara','My library':'Kütüphanem','Recent copies':'Son kopyalar','Pinned':'Sabitlenenler','Unorganized':'Düzenlenmemiş','Trash':'Çöp Kutusu','Folders':'Klasörler','Tags':'Etiketler','New folder':'Yeni klasör','New note':'Yeni not','Import':'İçe aktar','Screenshot':'Ekran görüntüsü','Hide':'Gizle','Close':'Kapat','Copy':'Kopyala','Paste into previous app':'Önceki uygulamaya yapıştır','Preview':'Önizleme','Pin':'Sabitle','Unpin':'Sabitlemeyi kaldır','Name and pin':'Adlandır ve sabitle','Pin to folder':'Klasöre ekleyerek sabitle','Add tags':'Etiket ekle','Take down':'Askıdan kaldır','Undo take down':'Kaldırmayı geri al','Export copies':'Kopyaları dışa aktar','Move to Trash':'Çöp Kutusu’na taşı','Restore':'Geri getir','Delete permanently':'Kalıcı sil','Cancel':'İptal','Save':'Kaydet','Save and next':'Kaydet ve sıradaki','Done':'Bitti','No matching items':'Eşleşen öğe yok','No items yet':'Henüz öğe yok','Try another search or filter.':'Başka arama veya filtre dene.','Copy something or import a file to get started.':'Başlamak için bir şey kopyala veya dosya aktar.','General':'Genel','History':'Geçmiş','Sources':'Kaynaklar','Keyboard shortcuts':'Klavye kısayolları','Updates':'Güncellemeler','About':'Hakkında','All types':'Tüm türler','Newest first':'Önce en yeni','Oldest first':'Önce en eski','Title':'Başlık','Last copied':'Son kopyalanan','Type':'Tür','Name':'Ad','Content':'İçerik','Note':'Not','Apply':'Uygula','Clear filters':'Filtreleri temizle','Grid':'Izgara','List':'Liste','Show pinned items':'Sabitlenenleri göster','Open in browser':'Tarayıcıda aç','Image markup':'Görsel işaretleme','Crop image':'Görseli kırp','Copy text from image':'Görseldeki yazıyı kopyala','Copied':'Kopyalandı','Check for updates':'Güncellemeleri kontrol et','Install update':'Güncellemeyi kur','Language':'Dil','Colors':'Renkler','Soft colors':'Yumuşak renkler','Neutral glass':'Nötr cam','Card size':'Kart boyutu','Small':'Küçük','Medium':'Orta','Large':'Büyük','Record shortcut':'Kısayol kaydet','Reset':'Sıfırla','Off':'Kapalı','Keep forever':'Süresiz tut','Pin without folder':'Klasörsüz sabitle','Search folders…':'Klasör ara…','Search actions…':'Eylem ara…','Search visible shelves…':'Görünür askılarda ara…','Search library…':'Kütüphanede ara…','Edit text':'Metni düzenle','No matching actions':'Eşleşen eylem yok','Deletion cleanup':'Silme temizliği','Retry cleanup':'Temizliği yeniden dene'};
Object.assign(TR,{"items":"öğe","selected":"seçili","Sort":"Sırala","Title, Z–A":"Başlık, Z–A","Best match":"En iyi eşleşme","Added":"Eklenme","Any time":"Herhangi bir zaman","Last 7 days":"Son 7 gün","Last 30 days":"Son 30 gün","Domain":"Alan adı","Domain filter":"Alan adı filtresi","Domain, e.g. youtube.com":"Alan adı, ör. youtube.com","Tags (match all)":"Etiketler (tümü eşleşsin)","Library results":"Kütüphane sonuçları","Library items":"Kütüphane öğeleri","Nothing here yet":"Henüz burada bir şey yok","Pin an item, or add a folder or tag to keep it here.":"Burada kalıcı tutmak için öğeyi sabitle veya klasör ya da etiket ekle.","Try another filter or view your recent copies.":"Başka bir filtre dene veya son kopyaları görüntüle.","View recent copies":"Son kopyaları görüntüle","Pins, folders and tags keep items beyond the history limit.":"Sabitleme, klasörler ve etiketler öğeleri geçmiş sınırından sonra da saklar.","Item details":"Öğe ayrıntıları","Select an item to view its details":"Ayrıntılarını görmek için bir öğe seç","Name this item":"Bu öğeye ad ver","Refresh link preview":"Link önizlemesini yenile","Open file":"Dosyayı aç","Remove from folder":"Klasörden çıkar","Remove tag":"Etiketi kaldır","Save to library":"Kütüphaneye kaydet","Annotation color":"İşaretleme rengi","Stroke width":"Çizgi kalınlığı","Fill":"Dolgu","Fill shapes":"Şekilleri doldur","Text size":"Yazı boyutu","Undo":"Geri al","Redo":"Yinele","Reset crop":"Kırpmayı sıfırla","Clear annotations":"İşaretlemeleri temizle","Apply crop":"Kırpmayı uygula","Link thumbnail":"Link küçük resmi","Preview controls":"Önizleme kontrolleri","Previous item":"Önceki öğe","Next item":"Sonraki öğe","Drag to crop · Enter applies · Esc cancels":"Kırpmak için sürükle · Enter uygular · Esc iptal eder","Space + drag to pan · Ctrl+Z undo · Ctrl+S save":"Space + sürükle ile taşı · Ctrl+Z geri al · Ctrl+S kaydet"});
Object.assign(TR,{'Drag to export file copies':'Dosya kopyalarını aktarmak için sürükle','Drag to insert text · Alt+drag to export file copies':'Yazıyı eklemek için sürükle · Dosya kopyaları için Alt+sürükle','Use Copy or Export to transfer these items.':'Bu öğeleri aktarmak için Kopyala veya Dışa Aktar kullan.','Library columns':'Kütüphane sütunları','Resize':'Boyutlandır','Ascending':'Artan','Descending':'Azalan'});
Object.assign(TR,{'Drag to add to a folder · Alt+drag to export file copies':'Klasöre eklemek için sürükle · Dosya kopyaları için Alt+sürükle'});
Object.assign(TR,{'Remove this folder and its subfolders? Item content remains in the library.':'Bu klasör ve alt klasörleri kaldırılsın mı? Öğelerin içeriği kütüphanede kalır.'});
Object.assign(TR,{'Tag actions':'Etiket işlemleri','Rename tag':'Etiketi yeniden adlandır','Remove this tag?':'Bu etiket kaldırılsın mı?','Its contents stay in your library.':'İçerikleri kütüphanende kalır.'});
Object.assign(TR,{"Export": "Dışa aktar", "The original image could not be opened.": "Özgün görsel açılamadı.", "The action could not be completed.": "İşlem tamamlanamadı.", "Save As…": "Farklı kaydet…", "Copy location": "Konumu kopyala", "Open containing folder": "İçeren klasörü aç", "Open with": "Birlikte aç", "Print": "Yazdır", "Share": "Paylaş", "Extract text": "Metni çıkar", "Extract text · %@": "Metni çıkar · %@", "Scan barcode or QR code": "Barkod / QR tara", "Save image to file": "Görseli dosyaya kaydet", "Save image as…": "Görseli farklı kaydet…", "Export menu": "Dışa aktarma menüsü", "Saving image…": "Görsel kaydediliyor…", "No other applications found": "Başka uygulama bulunamadı", "Sharing needs KDE Purpose (qml6).": "Paylaşım için KDE Purpose (qml6) gerekli.", "QR code scanning needs zbarimg (zbar).": "QR kod taraması için zbarimg (zbar) gerekli."});
Object.assign(TR,{'Add':'Ekle','No filters to clear':'Temizlenecek filtre yok','Link':'Link'});
Object.assign(TR,{'Exported %d':'%d dışa aktarıldı','Imported %d · failed %d. %@':'%d içe aktarıldı · %d başarısız. %@','Text file exceeds import limit':'Metin dosyası içe aktarma sınırını aşıyor','File exceeds import limit':'Dosya içe aktarma sınırını aşıyor','Unsupported image file':'Desteklenmeyen görsel dosyası','Shortcut %@ is unavailable.':'%@ kısayolu kullanılamıyor.','Could not restore: %@.':'Geri yüklenemedi: %@.','Working previous shortcuts are kept.':'Çalışan önceki kısayollar korundu.','Choose another combination in Settings.':'Ayarlar’da başka bir kombinasyon seçin.','Open mini clipboard':'Mini panoyu aç','Open mini clipboard (Alt+Meta+V)':'Mini panoyu aç (Alt+Meta+V)','A folder with this name already exists':'Bu adda bir klasör zaten var','Invalid folder name':'Geçersiz klasör adı','Invalid tag name':'Geçersiz etiket adı','Restore this item first.':'Önce bu öğeyi geri getir.','A shortcut could not be restored after a failed rotation.':'Başarısız bir döndürmeden sonra bir kısayol geri yüklenemedi.','A shortcut could not be restored after a failed swap.':'Başarısız bir değiş tokuştan sonra bir kısayol geri yüklenemedi.','Updates come from the Linux build.':'Güncellemeler Linux derlemesinden gelir.','This Linux build updates from its own repository (feat/linux-support). The Windows update channel is turned off.':'Bu Linux derlemesi kendi deposundan (feat/linux-support) güncellenir. Windows güncelleme kanalı kapalı.','Linux builds are updated from the source repository, not by the Windows installer.':'Linux derlemeleri Windows yükleyicisiyle değil, kaynak deposundan güncellenir.'});
Object.assign(TR,{'Video':'Video','Trim video':'Videoyu kırp','Start time':'Başlangıç','End time':'Bitiş','Wait for the video to load.':'Videonun yüklenmesini bekle.','Saving trimmed video…':'Kırpılan video kaydediliyor…','Saving…':'Kaydediliyor…','Enter saves · Esc cancels':'Enter kaydeder · Esc iptal eder','The trim could not be canceled. Try again.':'Kırpma iptal edilemedi. Tekrar dene.','The video could not be saved. Keep this range and try again.':'Video kaydedilemedi. Bu aralığı koruyup tekrar dene.','Select a still image first.':'Önce bir fotoğraf seç.'});
Object.assign(TR,{"Copies to clear": "Temizlenecek kopyalar", "%d unsaved copies": "%d kaydedilmemiş kopya", "Clear unsaved copies…": "Kaydedilmemiş kopyaları temizle…", "Clear unsaved copies?": "Kaydedilmemiş kopyalar temizlensin mi?", "%d unsaved copies will move to recoverable Library Trash. Pinned items, saved items, folders, tags and original files are kept.": "%d kaydedilmemiş kopya, Kütüphane’deki geri alınabilir Çöp Kutusu’na taşınacak. Sabitlenen ve kaydedilen öğeler, klasörler, etiketler ve orijinal dosyalar korunur."});
Object.assign(TR,{"Select area":"Alan seç","Full screen":"Tam ekran","Save to line":"Kaydet ve Askıya As","Drag across any area to capture · Enter saves · Esc cancels":"Alan seçmek için sürükleyin · Kaydet (Enter) ile askıya asın · İptal (Esc)","Zoom in":"Yaklaştır","Zoom out":"Uzaklaştır","Reset zoom":"Yaklaştırmayı sıfırla","Omarchy Gold & Night":"Omarchy Altın & Gece","Omarchy Nord & Emerald":"Omarchy Nord & Zümrüt","Omarchy Catppuccin Mocha":"Omarchy Catppuccin Mocha","Omarchy Rosé Pine & Mars":"Omarchy Rosé Pine & Mercan","Switch theme":"Temayı değiştir"});
Object.assign(TR,{"Select":"Seç","Select annotation":"İşaret seç","Number stamp":"Numara damgası","Blur":"Bulanıklaştır","Pixelate":"Pikselleştir","Fill color":"Dolgu rengi","Font":"Yazı tipi","Text color":"Metin rengi","Shadow":"Gölge","Drop shadow":"Gölge düşür","Effect strength":"Efekt gücü","Next number":"Sonraki numara","Redo":"Yinele","All items":"Tümü","Edna Dark":"Edna Koyu","Google Lens":"Google Lens","Search with Google Lens":"Google Lens ile ara","Open on GitHub":"GitHub’da aç","Update available":"Yeni sürüm mevcut"});
const ui = {view:'shelves',miniSearch:'',miniFilter:'all',miniActiveId:null,active:'image',selected:new Set(),focus:null,anchor:null,pages:{image:0,text:0,link:0},pinned:{image:false,text:false,link:false},search:'',searchOpen:false,scope:'all',favoritesOnly:false,type:'all',folder:null,tag:null,filterTags:[],searchMode:'all',days:0,domain:'',sort:'newest',list:false,preview:null,editingText:false,textDraft:'',editor:null,captureSession:null,freshlyCapturedId:null,videoTrim:null,modal:null,settingsTab:'general',historyCleanupKind:'all',shortcutsQuery:'',sidebarVisible:true,inspectorVisible:true,sidebarWidth:220,inspectorWidth:300,listColumns:{title:300,kind:80,tags:150,created:130},filtersOpen:false,selecting:false,searchEditing:false,zoom:1,pan:{x:0,y:0},lastEvent:'',undoFocus:[],busy:false};
let state = {items:[],folders:[],settings:{visibleKinds:KINDS,retentionDays:{image:30,text:30,link:30},shortcuts:{},localShortcuts:{}},view:'shelves',version:'',canUndo:false};
const imageHistories=new Map(),inspectorDrafts=new Map();
let inspectorTimer=null,inspectorSaving=null;
let textPreviewDraft=null,textPreviewTimer=null,textPreviewSaving=null;
let libraryImageSearch={key:'',ids:new Set(),scores:new Map(),available:false,indexing:false},imageSearchTimer=null,imageSearchGeneration=0;
let toastTimer, pointer=null, lastVisibility=null;
// Shared annotation engine (lib/annotations.cjs, loaded before this script).
const annotationEngine=window.clipboardLineAnnotations;
let pendingNativeState=null,nativeTransitionSaving=false,nativeTransitionBlocked=false;
let nativeStateRevision=0;
let librarySelection=null;
let receivedLibraryState=false,pendingInitialSurface=null,initialLibraryRefresh=false;
function languageCode(){const configured=state.settings.language||'system',code=configured==='system'?(typeof navigator!=='undefined'?navigator.language:'en'):configured;if(/^pt/i.test(code))return'pt-BR';if(/^zh/i.test(code))return'zh-Hans';return String(code).split('-')[0];}
const t = text => window.clipboardLineTranslations?.[languageCode()]?.[text] || (languageCode()==='tr'?TR[text]:null) || text;
const esc = value => String(value ?? '').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const attr = esc;
// Match the Mac folding (.diacriticInsensitive, .widthInsensitive): only the
// ideographic space and the Halfwidth and Fullwidth Forms block get compatibility
// mapping, so ＡＢＣ and ﾃｽﾄ match while ligatures (ﬁ) and circled digits (①) stay
// distinct as on the Mac. NFKC goes one step past the Mac's width mapping for
// half-width Hangul (ﾡ → conjoining ᄀ, not ㄱ), so compatibility jamo get NFKC too,
// and ￣ maps to ¯ as on the Mac instead of NFKC's space + macron. Then strip
// diacritics and use a locale-independent lower case: a Turkish default locale must
// not turn a typed I into dotless ı.
const fold = value => String(value || '').replace(/[\u3000\u3131-\u318e\uff01-\uffee]/g,character=>character==='\uffe3'?'\u00af':character.normalize('NFKC')).normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').toLowerCase();
let indexedItems=null,itemIndex=new Map();
const item = id => {if(indexedItems!==state.items){indexedItems=state.items;itemIndex=new Map(state.items.map(value=>[value.id,value]));}return itemIndex.get(id);};
const saved = value => value.pinned || value.retainedAt!=null || value.folderIds?.length || value.tags?.length;
// Match macOS displayTitle: a text's first non-blank line, trimmed and capped at 120 characters; a link's host.
const titleSegments = new Intl.Segmenter('en',{granularity:'grapheme'});
function firstLine(text){const value=String(text||'');let line='';for(let start=0;start<=value.length&&!line;){let end=value.indexOf('\n',start);if(end<0)end=value.length;line=value.slice(start,end).replace(/\r$/,'').replace(/^[\p{Zs}\t]+|[\p{Zs}\t]+$/gu,'');start=end+1;}if(line.length<=120)return line;let out='',count=0;for(const {segment} of titleSegments.segment(line)){if(count++===120)break;out+=segment;}return out;}
const title = value => value.name || value.title || (value.kind==='text' ? firstLine(value.text)||t('Untitled note') : value.kind==='link' ? (()=>{try{return new URL(value.url).hostname;}catch{return '';}})()||t('Link') : value.recording ? 'Video' : 'Image') || 'Untitled';
const thumbnail = value => { const url=value?.thumbnailUrl || value?.mediaUrl || ''; return /^appmedia:\/\/media\/[a-f0-9-]+(?:\/original|\/thumbnail)?(?:\?[^\s]*)?$/.test(url) || /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(url) ? url : ''; };
const previewMedia = value => thumbnail(value?.kind==='image'?{...value,thumbnailUrl:''}:value);
const recording = value => value?.kind==='image'&&value.recording===true;
function recordingURL(value){const url=value?.videoUrl||'';return recording(value)&&url.split('?')[0]==='appmedia://media/'+value.id+'/video'?url:'';}
function mediaTime(ms){const centiseconds=Math.max(0,Math.round((Number(ms)||0)/10)),minutes=Math.floor(centiseconds/6000);return minutes+':'+((centiseconds%6000)/100).toFixed(2).padStart(5,'0');}

const hotkey = action => state.settings.localShortcuts?.[action] ?? DEFAULT_KEYS[action] ?? '';
function shortcutContext(){if(ui.editingText)return'textEditing';if(ui.editor)return'imageMarkup';if(ui.preview)return item(ui.preview)?.kind+'Preview';return ui.view;}
function shortcutAllowed(action,context=shortcutContext(),view=ui.view){
 if(action==='actions')return true;
 if(['focusNextPane','focusPreviousPane','newNote','newFolder'].includes(action))return context==='library';
 if(action==='undoTrash')return context==='library'||view==='library'&&context.endsWith('Preview');
 if(context==='settings')return action==='close';
 if(context==='textEditing')return ['finishEditing','pin','pinnedOnly'].includes(action);
 if(['copy','paste'].includes(action))return true;
 if(context==='imageMarkup')return ['markup','crop',...Object.keys(MARKUP_TOOLS)].includes(action);
 if(Object.hasOwn(MARKUP_TOOLS,action))return false;
 if(OUTPUT_KEYS.includes(action))return context==='shelves'||context==='library'||context==='imagePreview';
 if(action==='finishEditing')return false;
 if(action==='switchShelf')return context==='shelves'||context.endsWith('Preview')&&view==='shelves';
 if(['library','toggleShelves','toggleLinks','toggleTexts','toggleImages','search'].includes(action)||/^select[1-9]$/.test(action))return context==='shelves';
 if(['librarySearch','allTypes','images','texts','links'].includes(action))return context==='library';
 if(['extendPrevious','extendNext','extendUp','extendDown','selectAll','export'].includes(action))return context==='shelves'||context==='library';
 if(action==='trash')return context==='shelves'||context==='library'||view==='library'&&context.endsWith('Preview');
 if(['first','last','previousPage','nextPage'].includes(action))return context==='shelves'||context==='library'||context.endsWith('Preview');
 if(action==='remove')return context==='shelves'||context.endsWith('Preview')&&view==='shelves';
 if(action==='undo')return context==='shelves'||context.endsWith('Preview')&&view==='shelves';
 if(action==='open')return context==='library'||context==='linkPreview';
 if(action==='edit')return context==='textPreview'||context==='library';
 if(action==='markup'&&context==='shelves')return true;
 if(['markup','crop'].includes(action))return context==='imagePreview'||context==='library';
 if(action==='copyOCR')return context==='shelves'||context==='library'||context==='imagePreview';
 return true;
}
// Physical Key*/Digit* codes remain authoritative. Synthetic/native input can
// omit them, so ASCII fallback letters and saved legacy letters share one form.
// Electron accelerators name arrows Up/Down/Left/Right and the plus key Plus; DOM names are rejected.
function globalAccelerator(key){return key.replace('Ctrl+','Control+').replace(/(^|\+)(Arrow(Up|Down|Left|Right)|\+)$/,(_match,prefix,name,arrow)=>prefix+(arrow||'Plus'));}
function canonicalShortcut(value){return value.replace(/(^|\+)([a-z])$/,(_match,prefix,key)=>prefix+key.toUpperCase());}
function shortcutCandidates(action,context=shortcutContext(),view=ui.view){
 if(!shortcutAllowed(action,context,view))return[];
 const stored=state.settings.localShortcuts||{};
 if(Object.hasOwn(stored,action)){const key=canonicalShortcut(stored[action]||'');return key&&!(action==='undoTrash'&&context==='imagePreview'&&key==='Ctrl+Z')?[key]:[];}
 const values=[DEFAULT_KEYS[action],...(DEFAULT_ALIASES[action]||[])].filter(Boolean);
 if(action==='trash'&&(context==='library'||view==='library'&&context.endsWith('Preview')))return ['S',...values,'Ctrl+Backspace'].map(canonicalShortcut);
 if(action==='undoTrash'&&(context==='library'||view==='library'&&context.endsWith('Preview')))return ['Backspace',...values].map(canonicalShortcut).filter(key=>context!=='imagePreview'||key!=='Ctrl+Z');
 return values.map(canonicalShortcut);
}
function resolveShortcut(shortcut,context=shortcutContext()){
 if(!shortcut)return null;shortcut=canonicalShortcut(shortcut);const stored=state.settings.localShortcuts||{},actions=Object.keys(DEFAULT_KEYS);
 return actions.find(action=>Object.hasOwn(stored,action)&&shortcutCandidates(action,context).includes(shortcut))||actions.find(action=>shortcutCandidates(action,context).includes(shortcut))||null;
}
function effectiveShortcut(action,context=shortcutContext()){return shortcutCandidates(action,context).filter(value=>resolveShortcut(value,context)===action).join(' / ');}
function shortcutSettingLabel(action){const stored=state.settings.localShortcuts||{};if(Object.hasOwn(stored,action))return stored[action]||t('Off');const contexts=['trash','undoTrash','focusNextPane','focusPreviousPane','newNote','newFolder'].includes(action)?['library']:['shelves','library','imagePreview','textPreview','linkPreview','imageMarkup','textEditing'];return[...new Set(contexts.flatMap(context=>shortcutCandidates(action,context).filter(value=>resolveShortcut(value,context)===action)))].join(' / ');}
const keyHint = action => effectiveShortcut(action) ? `<kbd>${esc(effectiveShortcut(action).replaceAll('Arrow',''))}</kbd>` : '';
// Main-process notices are English catalog keys. Numeric templates shared with
// the Mac catalog are matched and refilled so they are localized as well.
// [template, localizer for its %@ text]; %d is a number. Main sends the English template filled in.
const FORMATTED_MESSAGES=[['Exported %d · failed %d'],['Exported %d'],['Imported %d · failed %d. %@',detail=>{const at=detail.lastIndexOf(': ');return at<0?t(detail):detail.slice(0,at+2)+t(detail.slice(at+2));}],['Shortcut %@ is unavailable.'],['Could not restore: %@.',list=>list.split(', ').map(value=>t(value)).join(', ')]];
function formattedMessage(text){for(const [template,localize=value=>value] of FORMATTED_MESSAGES){const match=new RegExp('^'+template.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replaceAll('%d','(\\d+)').replaceAll('%@','(.+?)')+'$').exec(text);if(match){let index=0;return t(template).replace(/%(?:(\d)\$)?([d@])/g,(_value,position,kind)=>{const value=match[position?Number(position):++index];return kind==='@'?localize(value):value;});}}return null;}
// A notice of several sentences (a shortcut failure plus what was kept) is localized sentence by sentence.
function localizedMessage(message){const text=String(message??'');if(t(text)!==text)return t(text);const formatted=formattedMessage(text);if(formatted!=null)return formatted;const parts=text.split(/(?<=\.) (?=[A-Z])/);if(parts.length>1){const localized=parts.map(part=>t(part)!==part?t(part):formattedMessage(part)??part);if(localized.some((value,index)=>value!==parts[index]))return localized.join(' ');}return text;}
function selectedLabel(count){return t('%d selected').replace('%d',String(count));}
function toast(message) { const target=document.getElementById('toast'); target.textContent=message; target.classList.add('visible'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>target.classList.remove('visible'),3500); }
function visibleKinds() { return state.settings.visibleKinds?.length ? KINDS.filter(kind=>state.settings.visibleKinds.includes(kind)) : KINDS; }
let tokenQuery=null,searchTokens=[];
function matches(value,query) { const hay=fold([value.name,value.title,value.text,value.url,value.note,value.ocrText,...(value.tags||[])].join(' '));if(tokenQuery!==query){tokenQuery=query;searchTokens=fold(query).trim().split(/\s+/);}return searchTokens.every(token=>hay.includes(token)); }
let shelfItemsSource=null,shelfItemsQuery=null,shelfRows=new Map();
// A link saved by an earlier build had its createdAt renewed on a re-copy, so the newer of the two decides its place.
const linkTouched=value=>Math.max(value.lastCopiedAt??0,value.createdAt);
function rowItems(kind) {
 if(shelfItemsSource!==state.items||shelfItemsQuery!==ui.search){shelfItemsSource=state.items;shelfItemsQuery=ui.search;shelfRows.clear();}
 const key=kind+':'+!!ui.pinned[kind];if(!shelfRows.has(key))shelfRows.set(key,state.items.filter(value=>value.kind===kind&&!value.trashedAt&&!value.hiddenFromShelf&&(!ui.pinned[kind]||value.pinned)&&(!ui.search||matches(value,ui.search))).sort((a,b)=>kind==='link'?linkTouched(b)-linkTouched(a):b.createdAt-a.createdAt));return shelfRows.get(key);
}
function folderIncludes(value,id) { const ids=new Set([id]); let changed=true; while(changed){changed=false; for(const folder of state.folders)if(ids.has(folder.parentId)&&!ids.has(folder.id)){ids.add(folder.id);changed=true;}} return value.folderIds?.some(folder=>ids.has(folder)); }
function libraryBaseItems() { return state.items.filter(value=>{
 if(ui.scope==='trash' ? !value.trashedAt : value.trashedAt)return false;
 if(ui.scope==='saved'&&!saved(value))return false;
 if(ui.scope==='recent'&&saved(value))return false;
 if(ui.favoritesOnly&&!value.pinned)return false;
 if(ui.scope==='pinned'&&!value.pinned)return false;
 if(ui.scope==='unorganized'&&(!saved(value)||value.folderIds?.length||value.tags?.length))return false;
 if(ui.scope==='folder'&&!folderIncludes(value,ui.folder))return false;
 if(ui.scope==='tag'&&!value.tags?.includes(ui.tag))return false;
 if(ui.type!=='all'&&value.kind!==ui.type)return false;
 if(ui.filterTags.some(tag=>!value.tags?.includes(tag)))return false;
 if(ui.days&&value.createdAt<Date.now()-ui.days*86400000)return false;
 let wanted=ui.domain.trim().toLowerCase().replace(/^\.+|\.+$/g,'');if(/[^\x00-\x7f]/.test(wanted)&&!/[\/?#@:\\\s]/.test(wanted))try{wanted=new URL('https://'+wanted).hostname;}catch{}wanted=wanted.replace(/^www\./,'');
 if(wanted){try{const host=new URL(value.url).hostname.replace(/^www\./,'');if(host!==wanted&&!host.endsWith('.'+wanted))return false;}catch{return false;}}
 return true;
 }); }
function libraryItems(){const values=libraryBaseItems().filter(value=>{if(!ui.search)return true;const textMatch=matches(value,ui.search),visualMatch=value.kind==='image'&&libraryImageSearch.ids.has(value.id);return ui.searchMode==='visual'?visualMatch:ui.searchMode==='text'?textMatch:textMatch||visualMatch;});return values.sort((a,b)=>ui.sort==='oldest'?a.createdAt-b.createdAt:ui.sort==='title'?compareFoldedOnly(title(a),title(b))||b.createdAt-a.createdAt:ui.sort==='titleDescending'?compareFoldedOnly(title(b),title(a))||b.createdAt-a.createdAt:ui.sort==='relevance'?libraryRelevance(b)-libraryRelevance(a)||b.createdAt-a.createdAt:ui.sort==='copied'?(b.lastCopiedAt??b.createdAt)-(a.lastCopiedAt??a.createdAt):b.createdAt-a.createdAt);}
function libraryRelevance(value){return (ui.searchMode==='visual'?0:relevance(value))+(libraryImageSearch.scores.get(value.id)||0)*10;}
function libraryImageSearchKey(){if(ui.view!=='library'||!ui.search.trim()||ui.searchMode==='text')return'';const ids=libraryBaseItems().filter(value=>value.kind==='image').map(value=>value.id).sort();return JSON.stringify([ui.search.trim(),ids,state.imageSearch?.revision||0]);}
function queueLibraryImageSearch(){const key=libraryImageSearchKey();if(key===libraryImageSearch.key)return;clearTimeout(imageSearchTimer);const generation=++imageSearchGeneration;libraryImageSearch={key,ids:new Set(),scores:new Map(),available:false,indexing:!!key};if(!key)return;imageSearchTimer=setTimeout(async()=>{const [query,eligibleIds]=JSON.parse(key);if(query.length>2048){libraryImageSearch.indexing=false;render();return;}try{const reply=await api.command('searchImages',{query,eligibleIds});if(generation!==imageSearchGeneration||key!==libraryImageSearchKey())return;const result=reply?.result||{};const allowed=new Set(eligibleIds);libraryImageSearch={key,ids:new Set((result.ids||[]).filter(id=>allowed.has(id))),scores:new Map((result.scores||[]).filter(value=>allowed.has(value.id)&&Number.isFinite(value.score)).map(value=>[value.id,value.score])),available:result.available===true,indexing:result.indexing===true};if(ui.focus&&!libraryItems().some(value=>value.id===ui.focus))focusFirst();render();}catch{if(generation!==imageSearchGeneration)return;libraryImageSearch.indexing=false;libraryImageSearch.available=false;render();}},200);}
function librarySearchStatus(){if(!ui.search||ui.searchMode==='text')return'';if(libraryImageSearch.indexing||state.imageSearch?.indexing)return t('Indexing images locally…');if(!libraryImageSearch.available)return t('Visual search unavailable; text and OCR search remain available.');return'';}
function relevance(value){const query=fold(ui.search).trim();if(!query)return 0;const name=fold(title(value)),body=fold([value.text,value.url,value.note,value.ocrText,...(value.tags||[])].join(' '));return (name===query?24:0)+(name.includes(query)?10:0)+query.split(/\s+/).reduce((score,token)=>score+(name.includes(token)?4:0)+(body.includes(token)?1:0),0);}
function currentItems() { return ui.view==='library'?libraryItems():rowItems(ui.active); }
function selectedIds() { if(ui.preview){const value=item(ui.preview);return value&&!value.trashedAt&&!(ui.view==='shelves'&&value.hiddenFromShelf)?[ui.preview]:[];} const values=currentItems(); const selected=values.filter(value=>ui.selected.has(value.id)).map(value=>value.id); return selected.length?selected:(ui.focus&&values.some(value=>value.id===ui.focus)?[ui.focus]:[]); }
function reconcileLibraryFocus(){const values=libraryItems(),previous=ui.preview||ui.focus,next=values.find(value=>value.id===previous)||values[0];ui.selected=new Set(values.filter(value=>ui.selected.has(value.id)).map(value=>value.id));ui.focus=next?.id||null;if(!ui.selected.size&&next)ui.selected.add(next.id);if(!values.some(value=>value.id===ui.anchor))ui.anchor=ui.focus;if(ui.preview)ui.preview=next?.id||null;}
// Keep one real keyboard tab stop in the results. Model selection alone does
// not move Chromium focus out of a toolbar/search control or a closed dialog.
function focusLibraryResults(){
 if(ui.view!=='library'||ui.preview||ui.modal||ui.editingText||ui.editor)return false;
 const card=root.querySelector?.('.library-grid [data-item-id="'+ui.focus+'"]'),target=card||root.querySelector?.('.library-grid');
 target?.focus?.({preventScroll:true});card?.scrollIntoView?.({block:'nearest',inline:'nearest'});return !!target;
}
function libraryFocusIdentity(){
 if(ui.view!=='library'||ui.preview||ui.modal)return null;
 const focused=document.activeElement;if(!focused||isEditor(focused))return null;
 const card=focused.closest?.('.library-card');if(card&&focused===card)return{card:card.dataset.itemId};
 const region=['.library-toolbar','.sidebar','.library-controls','.library-filter-panel','.inspector','.library-list-header'].find(selector=>focused.closest?.(selector));
 if(!region)return null;return{region,id:focused.id||'',tag:focused.tagName,data:{...focused.dataset}};
}
function restoreLibraryFocus(identity){
 if(!identity||ui.view!=='library'||ui.preview||ui.modal)return;
 if(identity.card){const card=root.querySelector?.('.library-grid [data-item-id="'+identity.card+'"]');if(card)card.focus?.({preventScroll:true});else focusLibraryResults();return;}
 const controls=[...(root.querySelectorAll?.(identity.region+' button,'+identity.region+' [tabindex]')||[])],target=controls.find(node=>(identity.id?node.id===identity.id:node.tagName===identity.tag&&Object.entries(identity.data).every(([key,value])=>node.dataset[key]===value)));
 target?.focus?.({preventScroll:true});
}
function libraryPaneTargets(){
 const navigation=root.querySelector?.('.sidebar [data-action="scope"].active,.sidebar [data-action="folder-scope"].active,.sidebar [data-action="tag-scope"].active')||root.querySelector?.('.sidebar [data-action="scope"]');
 return[{id:'sidebar',node:navigation},{id:'content',node:root.querySelector?.('.library-grid [data-item-id="'+ui.focus+'"]')||root.querySelector?.('.library-grid')},{id:'inspector',node:root.querySelector?.('.inspector #detail-name')||root.querySelector?.('.inspector input,.inspector textarea,.inspector button:not([disabled])')},{id:'search',node:document.getElementById('search-input')}].filter(value=>value.node?.isConnected!==false&&value.node);
}
async function cycleLibraryPane(direction){
 if(ui.view!=='library'||ui.preview||ui.modal||!await flushInspectorDrafts())return;
 const targets=libraryPaneTargets();if(!targets.length)return;const active=document.activeElement;
 const current=active?.id==='search-input'?'search':active?.closest?.('.sidebar')?'sidebar':active?.closest?.('.inspector')?'inspector':'content';
 const at=targets.findIndex(value=>value.id===current),next=targets[(Math.max(0,at)+direction+targets.length)%targets.length];next.node.focus?.({preventScroll:true});next.node.scrollIntoView?.({block:'nearest',inline:'nearest'});
}
function libraryNavigationControls(){return[...(root.querySelectorAll?.('.sidebar [data-action="scope"],.sidebar [data-action="folder-scope"],.sidebar [data-action="tag-scope"]')||[])];}
async function libraryControlKey(event){
 if(ui.view!=='library'||ui.preview||ui.modal)return false;
 const target=event.target,button=target.closest?.('button');if(!button)return false;
 const modified=event.ctrlKey||event.metaKey||event.altKey||event.shiftKey;if(modified)return false;
 const navigation=libraryNavigationControls(),index=navigation.indexOf(button);
 if(index>=0&&['ArrowUp','ArrowDown','Home','End','ArrowRight','Enter',' '].includes(event.key)){
  event.preventDefault();if(!await flushInspectorDrafts())return true;
  const next=event.key==='Home'?0:event.key==='End'?navigation.length-1:Math.max(0,Math.min(navigation.length-1,index+(event.key==='ArrowUp'?-1:event.key==='ArrowDown'?1:0))),chosen=navigation[next],identity={...chosen.dataset};
  await clickAction(chosen);
  if(['Enter',' ','ArrowRight'].includes(event.key))focusLibraryResults();else libraryNavigationControls().find(node=>Object.entries(identity).every(([key,value])=>node.dataset[key]===value))?.focus?.({preventScroll:true});return true;
 }
 if(['Enter',' '].includes(event.key))return true; // Keep the browser's button activation default.
 if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)){
  event.preventDefault();const group=button.closest?.('.type-segments')||button.closest?.('.toolbar')||button.closest?.('.library-controls')||button.closest?.('.library-toolbar')||button.closest?.('.inspector-primary-actions');
  const controls=[...(group?.querySelectorAll?.('button:not([disabled])')||[])],at=controls.indexOf(button);if(at<0)return true;
  const next=event.key==='Home'?0:event.key==='End'?controls.length-1:Math.max(0,Math.min(controls.length-1,at+(['ArrowLeft','ArrowUp'].includes(event.key)?-1:1))),chosen=controls[next],identity={...chosen.dataset};
  if(button.closest?.('.type-segments'))await clickAction(chosen);
  const region=button.closest?.('.type-segments')?'.type-segments':button.closest?.('.library-toolbar')?'.library-toolbar':button.closest?.('.library-controls')?'.library-controls':'.inspector-primary-actions';
  [...(root.querySelectorAll?.(region+' button:not([disabled])')||[])].find(node=>Object.entries(identity).every(([key,value])=>node.dataset[key]===value))?.focus?.({preventScroll:true});return true;
 }
 return false;
}
function focusFirst({preferImages=false}={}) {
 const kinds=visibleKinds();
 if(ui.view==='shelves'){
  const preferred=preferImages&&kinds.includes('image')?['image',...kinds.filter(kind=>kind!=='image')]:[ui.active,...kinds.filter(kind=>kind!==ui.active)].filter(kind=>kinds.includes(kind));
  ui.active=preferred.find(kind=>rowItems(kind).length)||kinds[0]||'image';
 }
 const first=currentItems()[0];ui.selected=new Set(first?[first.id]:[]);ui.focus=first?.id||null;ui.anchor=ui.focus;ui.pages={image:0,text:0,link:0};
}
function clearShelfSession(){document.body?.classList?.remove?.('dragging-out');ui.search='';ui.searchOpen=false;ui.searchEditing=false;ui.selecting=false;ui.selected.clear();ui.focus=null;ui.anchor=null;ui.pages={image:0,text:0,link:0};}
function resetShelfSession(){document.body?.classList?.remove?.('dragging-out');clearShelfSession();focusFirst({preferImages:true});}
function reconcileVisibleShelves(previousKinds){
 if(ui.view!=='shelves')return;
 const kinds=visibleKinds();for(const kind of kinds)if(!previousKinds.includes(kind))ui.pages[kind]=0;
 const values=kinds.includes(ui.active)?rowItems(ui.active):[];
 if(!values.some(value=>value.id===ui.focus)){focusFirst({preferImages:true});return;}
 ui.selected=new Set(values.filter(value=>ui.selected.has(value.id)).map(value=>value.id));
 if(!ui.selected.size)ui.selected.add(ui.focus);
 if(!values.some(value=>value.id===ui.anchor))ui.anchor=ui.focus;
}
function dirtyPreview(){return !!(inspectorDrafts.size || inspectorSaving || ui.editor?.dirty || ui.videoTrim || textPreviewSaving || ui.editingText && ui.textDraft!==(item(ui.preview)?.text||''));}
function clearBrowsingOverlays(){closeOutputMenu();releaseShortcutRecording(ui.modal);ui.preview=null;ui.editor=null;ui.videoTrim=null;ui.editingText=false;ui.modal=null;ui.zoom=1;ui.pan={x:0,y:0};pointer=null;}
function finishPendingNativeState(){if(nativeTransitionSaving||!nativeTransitionBlocked||!pendingNativeState||dirtyPreview())return false;const next=pendingNativeState;pendingNativeState=null;nativeTransitionBlocked=false;clearBrowsingOverlays();applyState(next);return true;}
async function saveForNativeTransition(){nativeTransitionSaving=true;let saved=false;try{saved=await flushPreview();}catch(error){toast(error.message);}finally{nativeTransitionSaving=false;}
 if(saved){const next=pendingNativeState;pendingNativeState=null;nativeTransitionBlocked=false;clearBrowsingOverlays();if(next)applyState(next);}
 else{nativeTransitionBlocked=true;render();toast('Changes could not be saved. Keep this draft open; use Done or Save to retry.');if(pendingNativeState?.windowVisible===false){pendingNativeState=null;nativeTransitionBlocked=false;void api.command(ui.view==='library'?'library':ui.view==='settings'?'settings':'show').then(applyState).catch(error=>toast(error.message));}}}
function applyState(next,{initial=false}={}) {
 if(!next)return;
 if(ui.modal?.type==='record'&&ui.modal.recordingReady&&Object.hasOwn(next,'shortcutRecordingToken')&&next.shortcutRecordingToken!==ui.modal.recordingToken){const previous=ui.modal;ui.modal=null;releaseShortcutRecording(previous);}
 if(next.surfaceOnly===true){
  // The native window can change visibility while its first full IPC snapshot
  // is still in flight. Keep that event until the initial library is ready.
  if(!receivedLibraryState){pendingInitialSurface=next;return;}
  // A full content snapshot can be waiting for an editor save. A later native
  // visibility event must update that pending snapshot, never replace its
  // fresh content with the older rendered library.
  next={...(pendingNativeState||state),...next};
 }else if(Array.isArray(next.items)){
  if(initial&&pendingInitialSurface&&Number.isSafeInteger(next.libraryRevision)&&Number.isSafeInteger(pendingInitialSurface.libraryRevision)&&next.libraryRevision<pendingInitialSurface.libraryRevision){
   // The initial reply was captured before a newer committed library. Re-read
   // the native state instead of attaching its new revision to old content.
   if(!initialLibraryRefresh){initialLibraryRefresh=true;void api.state().then(current=>{initialLibraryRefresh=false;if(!receivedLibraryState)applyState(current,{initial:true});}).catch(error=>{initialLibraryRefresh=false;toast(error.message);});}return;
  }
  receivedLibraryState=true;if(initial&&pendingInitialSurface&&(!Number.isSafeInteger(next.libraryRevision)||!Number.isSafeInteger(pendingInitialSurface.libraryRevision)||next.libraryRevision===pendingInitialSurface.libraryRevision))next={...next,...pendingInitialSurface};pendingInitialSurface=null;
  // A full snapshot replaces every cached projection after an actual edit.
  delete next.surfaceOnly;
 }else return;
 if(nativeTransitionSaving){pendingNativeState=next;return;}
 if(ui.outputMenu){const menuItem=ui.outputMenu.id&&(next.items||[]).find(value=>value.id===ui.outputMenu.id);if((next.view&&next.view!==ui.view)||next.windowVisible===false||ui.outputMenu.id&&(!menuItem||menuItem.trashedAt))closeOutputMenu();}
 const nextSignature=next.viewEvent?JSON.stringify(next.viewEvent):'';
 const changesSurface=(next.view&&next.view!==ui.view)||(next.windowVisible===false&&lastVisibility!==false)||(nextSignature&&nextSignature!==ui.lastEvent&&(next.viewEvent.selectId||next.viewEvent.search||next.viewEvent.settingsTab));
 if(changesSurface&&(ui.preview||ui.editor||ui.editingText||ui.modal||inspectorDrafts.size||inspectorSaving)){
  if(dirtyPreview()){pendingNativeState=next;if(!nativeTransitionBlocked)void saveForNativeTransition();return;}
  pendingNativeState=null;nativeTransitionBlocked=false;clearBrowsingOverlays();
 }
 const previousView=ui.view,previousKinds=visibleKinds(),firstState=lastVisibility===null;
 if(previousView==='library'&&next.view&&next.view!=='library')librarySelection={focus:ui.focus,anchor:ui.anchor,selected:[...ui.selected]};
 const wasHidden=lastVisibility===false&&next.windowVisible===true; lastVisibility=next.windowVisible ?? lastVisibility; const previousSettings=state.settings;state=next;for(const [property,key]of Object.entries({list:'libraryListMode',inspectorVisible:'libraryInspectorVisible',sidebarVisible:'librarySidebarVisible',sidebarWidth:'librarySidebarWidth',inspectorWidth:'libraryInspectorWidth',listColumns:'libraryListColumns'})){if(next.settings[key]!=null&&(firstState||(property==='listColumns'?JSON.stringify(previousSettings?.[key])!==JSON.stringify(next.settings[key]):previousSettings?.[key]!==next.settings[key])))ui[property]=next.settings[key];} if(['shelves','library','settings','capture','mini'].includes(next.view))ui.view=next.view;
 if(next.viewEvent?.mousePosition)ui.miniPosition=next.viewEvent.mousePosition;
 if(next.windowVisible===false||(next.view&&next.view!=='mini'))ui.miniPosition=null;
 if(ui.view==='capture'&&next.pendingCapture){initCaptureSession(next.pendingCapture);}else if(ui.view!=='capture'){ui.captureSession=null;}
 const fresh=wasHidden||previousView!==ui.view||firstState;
 if(wasHidden)document.body?.classList?.remove?.('dragging-out');
 if(ui.view==='shelves'&&next.windowVisible===false)clearShelfSession();
 else if(fresh&&!ui.preview){if(ui.view==='shelves')resetShelfSession();else if(ui.view==='library'){if(previousView!=='library'){ui.focus=librarySelection?.focus||null;ui.anchor=librarySelection?.anchor||null;ui.selected=new Set(librarySelection?.selected||[]);}reconcileLibraryFocus();}else if(ui.view!=='capture')focusFirst();}
 else if(JSON.stringify(previousKinds)!==JSON.stringify(visibleKinds()))reconcileVisibleShelves(previousKinds);
 const signature=next.viewEvent?JSON.stringify(next.viewEvent):'';
 // Showing a hidden native window can broadcast resize before it is visible.
 // Leave its search/capture event pending until the visible packet arrives;
 // otherwise the fresh-reveal reset would erase an already-consumed event.
 if(lastVisibility!==false&&signature&&signature!==ui.lastEvent){ui.lastEvent=signature;const event=next.viewEvent;if(event.settingsTab)ui.settingsTab=event.settingsTab;if(event.selectId){ui.active=event.kind||item(event.selectId)?.kind||ui.active;ui.focus=event.selectId;ui.selected=new Set([event.selectId]);ui.preview=event.preview?event.selectId:null;ui.editingText=false;ui.editor=null;ui.zoom=1;ui.pan={x:0,y:0};if(event.freshlyCaptured){ui.freshlyCapturedId=event.selectId;setTimeout(()=>{if(ui.freshlyCapturedId===event.selectId)ui.freshlyCapturedId=null;},1400);}if(event.crop)void beginImageEdit('crop');}if(event.search){ui.searchOpen=true;ui.searchEditing=true;setTimeout(()=>document.getElementById('search-input')?.focus(),0);}}
 if(ui.focus&&!item(ui.focus))ui.focus=null;
 if(!ui.focus&&!ui.preview&&lastVisibility!==false&&ui.view!=='capture')focusFirst();
 render();if(fresh&&ui.view==='library'&&lastVisibility!==false)focusLibraryResults();
}
async function command(action,payload={}) { try { const revision=nativeStateRevision;const next=await api.command(action,payload);if((next?.items||next?.surfaceOnly)&&revision===nativeStateRevision)applyState(next);if(next?.result?.error){toast(localizedMessage(next.result.error));return null;}return next; } catch(error){toast(localizedMessage(error?.message||'The action could not be completed.'));return null;} }
function button(action,label,extra='') { return `<button data-action="${action}" ${extra}>${esc(t(label))}</button>`; }
function icon(name) {
 const paths={lens:'<circle cx="12" cy="12" r="3.2"/><path d="M5 9V7a2 2 0 0 1 2-2h2m6 0h2a2 2 0 0 1 2 2v2m0 6v2a2 2 0 0 1-2 2h-2m-6 0H7a2 2 0 0 1-2-2v-2"/><circle cx="17.8" cy="17.8" r="1.35" fill="currentColor" stroke="none"/>',export:'<path d="M12 15V3M8 7l4-4 4 4M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',play:'<path d="m8 4 13 8-13 8Z"/>',pause:'<path d="M8 4v16M16 4v16"/>',shelves:'<path d="M12 3a2.5 2.5 0 0 0-2.5 2.5c0 .7.3 1.4.8 1.9L2.5 14.5A1.5 1.5 0 0 0 3.5 17h17a1.5 1.5 0 0 0 1-2.5L13.7 6.4A2.5 2.5 0 0 0 14.5 4.5 2.5 2.5 0 0 0 12 2z"/><circle cx="12" cy="11" r="1"/>',search:'<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.5 4.5"/>',zoomIn:'<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.5 4.5M10.8 7.8v6M7.8 10.8h6"/>',zoomOut:'<circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.5 4.5M7.8 10.8h6"/>',theme:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18c1.7 0 3-1.3 3-3 0-.8-.3-1.5-.8-2-.5-.5-.8-1.2-.8-2 0-1.7 1.3-3 3-3h1.6A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="9.5" cy="7.5" r="1"/><circle cx="14.5" cy="7.5" r="1"/>',library:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 5 5"/>',text:'<path d="M4 5h16M4 10h16M4 15h12M4 20h9"/>',link:'<path d="m10 14 4-4m-5 7-2 2a4.2 4.2 0 0 1-6-6l5-5a4.2 4.2 0 0 1 6 0m3-1 2-2a4.2 4.2 0 0 1 6 6l-5 5a4.2 4.2 0 0 1-6 0"/>',pin:'<path d="m9 3 6 0-1 6 4 4v2H6v-2l4-4-1-6Zm3 12v7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m10 5 7 7-7 7"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>',actions:'<path d="M8 3v14a3 3 0 1 1-3-3h14a3 3 0 1 1-3 3V6a3 3 0 1 1 3 3H5a3 3 0 1 1 3-3"/>',sidebar:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>',details:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M15 4v16"/>',note:'<path d="M14 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-8M10 14l2-5 7-7 3 3-7 7-5 2Z"/>',filter:'<path d="M3 6h18M6 12h12M10 18h4"/>',list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>',select:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',minus:'<path d="M5 12h14"/>',maximize:'<rect x="5" y="5" width="14" height="14" rx="1"/>',expand:'<path d="M8 3H3v5M3 3l7 7M16 21h5v-5M21 21l-7-7"/>',history:'<path d="M3 12a9 9 0 1 0 3-7M3 3v6h6M12 7v5l3 2"/>',folder:'<path d="M3 7V5h6l2 2h10v13H3Z"/>',check:'<path d="m5 12 4 4L19 6"/>',marker:'<path d="m5 17 3 3 12-12-5-5L3 15l2 2Zm-3 4h8"/>',number:'<circle cx="12" cy="12" r="8.5"/><path d="m10.5 9 2-1.5V16.5"/>',blur:'<circle cx="12" cy="12" r="8.5" stroke-dasharray="2.5 2.5"/><circle cx="12" cy="12" r="3.5"/>',pixelate:'<path d="M4 4h5v5H4zM15 4h5v5h-5zM9.5 9.5h5v5h-5zM4 15h5v5H4zM15 15h5v5h-5z"/>',rectangle:'<rect x="4" y="5" width="16" height="14" rx="1"/>',ellipse:'<ellipse cx="12" cy="12" rx="9" ry="7"/>',arrow:'<path d="m4 20 16-16M9 4h11v11"/>',line:'<path d="m4 20 16-16"/>',undo:'<path d="m7 4-5 5 5 5M2 9h12a6 6 0 0 1 0 12"/>',redo:'<path d="m17 4 5 5-5 5M22 9H10a6 6 0 0 0 0 12"/>',edit:'<path d="m4 16-1 5 5-1L21 7l-4-4L4 16Zm11-11 4 4"/>',crop:'<path d="M7 2v15h15M2 7h15v15"/>',tag:'<path d="M3 3h8l10 10-8 8L3 11Z"/><circle cx="7" cy="7" r="1"/>',trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>'};
 return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.library}</svg>`;
}
function iconButton(action,name,label,extra=''){return `<button class="icon-button quiet" data-action="${action}" title="${attr(t(label))}" aria-label="${attr(t(label))}" ${extra}>${icon(name)}</button>`;}
function windowControls(){return `<div class="window-controls">${iconButton('windowMinimize','minus','Minimize')}${iconButton('windowMaximize','maximize',state.windowMaximized?'Restore window':'Maximize')}${iconButton('windowClose','close','Close')}</div>`;}
async function setLibraryLayout(patch){Object.assign(ui,patch);render();const names={list:'libraryListMode',inspectorVisible:'libraryInspectorVisible',sidebarVisible:'librarySidebarVisible',sidebarWidth:'librarySidebarWidth',inspectorWidth:'libraryInspectorWidth',listColumns:'libraryListColumns'};return command('setSettings',{patch:Object.fromEntries(Object.entries(patch).filter(([key])=>names[key]).map(([key,value])=>[names[key],value]))});}
function libraryTitle(){return ui.scope==='folder'?folderPath(ui.folder):ui.scope==='tag'?'# '+ui.tag:t({all:'All items',saved:'My library',recent:'Recent copies',pinned:'Pinned',unorganized:'Unorganized',trash:'Trash'}[ui.scope]||'Library');}
function topbar(){
 if(ui.view==='shelves'||ui.view==='capture')return '';
 if(ui.view==='settings')return `<header class="topbar"><span class="window-title">RavenBoard — ${esc(t('Settings'))}</span><div class="grow"></div>${iconButton('actions','actions','Actions')}${windowControls()}</header>`;
 return `<header class="topbar library-toolbar">${iconButton('toggle-sidebar','sidebar','Toggle sidebar','aria-pressed="'+ui.sidebarVisible+'"')}<div class="window-title"><strong>${esc(libraryTitle())}</strong><small>${libraryItems().length} ${esc(t('items'))}</small></div><div class="toolbar library-main-tools">${iconButton('new-note','note','New note')}${iconButton('pin','pin','Pin')}${iconButton('view-mode',ui.list?'library':'list',ui.list?'Grid':'List')}${iconButton('toggle-filters','filter','Filters','aria-pressed="'+ui.filtersOpen+'"')}${iconButton('actions','actions','Actions')}</div><div class="grow"></div><label class="library-search">${icon('search')}<input id="search-input" data-focus="library-search" value="${attr(ui.search)}" placeholder="${attr(t('Search library…'))}" aria-label="${attr(t('Search Library'))}"></label>${iconButton('toggle-inspector','details','Show details','aria-pressed="'+ui.inspectorVisible+'"')}${windowControls()}</header>`;
}
function shelfPageSize(){const width=Number(window.innerWidth)||1600, cardWidth={small:120,medium:150,large:202}[state.settings.cardSize||'medium'];return Math.max(1,Math.min(9,Math.floor((width-48+24)/(cardWidth+24))));}
function card(value,index,library=false,staticSelection=false) {
 const image=thumbnail(value),name=title(value),dragHint=t(library?'Drag to add to a folder · Alt+drag to export file copies':value.kind==='image'?'Drag to export file copies':'Drag to insert text · Alt+drag to export file copies');
 const media=value.kind==='image'?`<img src="${attr(image)}" alt="${attr(name)}" loading="lazy" draggable="false">${recording(value)?`<span class="recording-badge" aria-label="${attr(t('Video'))}">${icon('play')}<span>${mediaTime(value.durationMs)}</span></span>`:''}`:value.kind==='text'?`<div class="card-body">${esc(value.text)}</div>`:`${image?`<img class="link-thumb" src="${attr(image)}" alt="" loading="lazy" draggable="false">`:`<div class="link-placeholder">${icon('link')}</div>`}<div class="card-title">${esc(name)}</div><div class="card-caption">${esc(hostname(value.url))}</div>`;
 const body=library&&ui.list?`<div class="list-title"><div class="list-thumbnail kind-${value.kind}">${value.kind==='text'?icon('text'):image?`<img src="${attr(image)}" alt="" loading="lazy" draggable="false">`:icon(value.kind)}</div><span class="card-title">${esc(name)}</span></div><span class="list-kind">${esc(t(TITLES[value.kind]))}</span><span class="list-tags">${esc((value.tags||[]).join(', '))}</span><time class="list-added" datetime="${attr(new Date(value.createdAt).toISOString())}">${esc(new Date(value.createdAt).toLocaleDateString())}</time>`:library?`<div class="library-media">${media}</div><div class="library-card-info"><div class="card-title">${esc(name)}</div><span class="card-caption">${icon(value.kind)}${esc(value.kind==='link'?hostname(value.url):t(TITLES[value.kind]))}</span>${value.tags?.length?`<span class="card-tags">${value.tags.slice(0,2).map(tag=>`<span class="tag">${esc(tag)}</span>`).join('')}</span>`:''}</div>`:`${value.kind==='text'&&value.name?`<div class="card-title">${esc(value.name)}</div>`:''}${media}${value.kind==='image'&&value.name?`<div class="card-caption">${esc(value.name)}</div>`:''}`;
 const width=Number(window.innerWidth)||1600,cw={small:120,medium:150,large:202}[state.settings.cardSize||'medium'],fraction=Math.max(0,Math.min(1,(24+cw/2+index*(cw+24))/width)),sag=4*Math.min(30,width*.018)*fraction*(1-fraction);
 const tiltSeed=((value.id?value.id.charCodeAt(0)+value.id.charCodeAt(value.id.length-1):index)+index*7)%5-2,tilt=(tiltSeed*0.65).toFixed(2);
 return `<article class="card kind-${value.kind} ${!staticSelection&&ui.focus===value.id?'focused':''} ${!staticSelection&&ui.selected.has(value.id)?'selected':''} ${library?'library-card':''} ${recording(value)?'recording-card':''} ${!library&&ui.freshlyCapturedId===value.id?'fresh-arrival':''}" ${!library?`style="--sag:${sag.toFixed(2)}px;--tilt:${tilt}deg"`:''} data-item-id="${attr(value.id)}" tabindex="${library?(ui.focus===value.id?0:-1):0}" role="option" aria-selected="${!staticSelection&&ui.selected.has(value.id)}" aria-label="${attr(name)}" aria-description="${attr(dragHint)}" title="${attr(dragHint)}" draggable="true">${body}<div class="card-controls">${library?iconButton('card-copy','copy','Copy',`data-id="${value.id}" tabindex="-1"`):''}<button data-action="card-pin" data-id="${value.id}" class="${value.pinned?'pinned':''}" ${library?'tabindex="-1"':''} aria-label="${attr(t(value.pinned?'Unpin':'Pin'))}" title="${attr(t(value.pinned?'Unpin':'Pin'))}">${icon('pin')}</button>${library?'':`<button data-action="card-remove" data-id="${value.id}" aria-label="${attr(t('Take down'))}" title="${attr(t('Take down'))}">${icon('close')}</button>`}</div>${!library&&index<9?`<span class="card-number" aria-hidden="true">${index+1}</span>`:''}</article>`;
}
function hostname(url) { try{return new URL(url).hostname.replace(/^www\./,'');}catch{return '';}}
function empty() { return `<div class="empty"><strong>${esc(t(ui.search?'No matching items':'No items yet'))}</strong><span>${esc(t(ui.search?'Try another search or filter.':'Copy something or import a file to get started.'))}</span></div>`; }
function searchHUD(){if(!ui.searchOpen)return '';const count=visibleKinds().reduce((n,kind)=>n+rowItems(kind).length,0);if(!ui.searchEditing)return `<div class="search-summary"><button data-action="search">${icon('search')}<span>${esc(ui.search||t('Search shelves'))}</span><small>${count}</small><kbd>${esc(hotkey('search'))}</kbd></button>${iconButton('close-search','close','Close')}</div>`;
 return `<section class="search-hud" role="search" aria-label="${attr(t('Search shelves'))}"><header><span class="scope-chips">${visibleKinds().map(kind=>`<span class="scope-chip kind-${kind}">${icon(kind)}${esc(t(TITLES[kind]))}</span>`).join('')}</span><span class="grow"></span>${iconButton('actions','actions','Actions')}${iconButton('close-search','close','Close')}</header><label class="search-field">${icon('search')}<input id="search-input" data-focus="shelf-search" placeholder="${attr(t('Search visible shelves…'))}" value="${attr(ui.search)}" aria-label="${attr(t('Search shelves'))}" autocomplete="off"></label><footer><span>${count} ${esc(t('items'))} · ${esc(t('Visible shelves'))}</span><span class="grow"></span><kbd>↑ ↓</kbd> ${esc(t('Browse results'))}<kbd>Esc</kbd> ${esc(t('Close'))}</footer></section>`;
}
function shelfRow(kind,size,staticSelection=false,isTopRow=false){
 const values=rowItems(kind),max=Math.max(0,Math.ceil(values.length/size)-1);ui.pages[kind]=Math.min(ui.pages[kind],max);const page=ui.pages[kind]||0;
 const active=!staticSelection&&ui.active===kind;
 const isTop=isTopRow||visibleKinds()[0]===kind;
 const menuLeading=isTop?`${iconButton('actions','actions','Actions')}${iconButton('search','search','Search shelves')}`:'';
 const updatePill=(state.update?.canInstall||state.update?.status==='available')?`<button class="update-badge" data-action="${state.update?.githubChannel?'open-update-release':'check-updates'}" title="${attr(t('Update available')+': v'+(state.update?.availableVersion||''))}">● v${esc(state.update?.availableVersion||'')}</button>`:'';
 const menuTrailing=isTop?`${iconButton('toggle-selection','select','Select items','aria-pressed="'+ui.selecting+'"')}${iconButton('cycle-theme','theme','Switch theme')}${iconButton('library','library','Library')}${iconButton('settings','settings','Settings')}${updatePill}${iconButton('hide','close','Hide')}`:'';
 const tools=`${menuLeading}<button class="icon-button quiet" data-action="pinned-kind" data-kind="${kind}" aria-pressed="${ui.pinned[kind]}" title="${attr(t('Show pinned items'))}">${icon('pin')}</button>${iconButton('page-back','left','Previous page',`data-kind="${kind}" ${!page?'disabled':''}`)}<span class="selection-info">${values.length?page+1:0} / ${Math.max(1,max+1)}</span>${iconButton('page-next','right','Next page',`data-kind="${kind}" ${page>=max?'disabled':''}`)}${menuTrailing}`;
 return `<section class="shelf ${active?'active-shelf':''}" data-shelf="${kind}" data-page-size="${size}" aria-label="${attr(t(TITLES[kind]))}"><div class="shelf-head"><button class="shelf-title quiet kind-${kind}" data-action="activate-shelf" data-kind="${kind}">${icon(kind)}${esc(t(TITLES[kind]))}<span class="shelf-count">${values.length}</span></button><div class="grow"></div><div class="shelf-tools">${tools}</div></div><svg class="line rope" viewBox="0 0 1000 95" preserveAspectRatio="none" aria-hidden="true"><path d="M 0 32 Q 500 ${32+Math.min(30,(Number(window.innerWidth)||1600)*.018)*2} 1000 32"/></svg><div class="cards" role="listbox" aria-label="${attr(t(TITLES[kind]))}" aria-multiselectable="true">${values.length?values.slice(page*size,page*size+size).map((value,index)=>card(value,index,false,staticSelection)).join(''):empty()}</div></section>`;
}
function getMiniItems(){
 const query=(ui.miniSearch||'').trim().toLowerCase();
 const filter=ui.miniFilter||'all';
 return state.items
  .filter(item=>{
   if(item.trashedAt)return false;
   if(filter==='pinned'&&!item.pinned)return false;
   if(filter!=='all'&&filter!=='pinned'&&item.kind!==filter)return false;
   if(!query)return true;
   if(item.kind==='text')return (item.text||'').toLowerCase().includes(query)||(item.name||'').toLowerCase().includes(query);
   if(item.kind==='link')return (item.url||'').toLowerCase().includes(query)||(item.title||'').toLowerCase().includes(query);
   if(item.kind==='image')return (item.name||'').toLowerCase().includes(query)||(item.ocrText||'').toLowerCase().includes(query);
   return true;
  })
  .sort((a,b)=>{
   if(a.pinned&&!b.pinned)return -1;
   if(!a.pinned&&b.pinned)return 1;
   return (b.createdAt||0)-(a.createdAt||0);
  })
  .slice(0,50);
}
function formatMiniTime(ms){
 if(!ms)return '';
 const diff=Date.now()-ms,sec=Math.floor(diff/1000);
 if(sec<60)return 'Az önce';
 const min=Math.floor(sec/60);
 if(min<60)return min+' dk önce';
 const hrs=Math.floor(min/60);
 if(hrs<24)return hrs+' sa önce';
 const days=Math.floor(hrs/24);
 if(days<7)return days+' gün önce';
 return new Date(ms).toLocaleDateString('tr-TR',{month:'short',day:'numeric'});
}
function miniEmptyState(query,filter){
 return `<div class="mini-empty"><div class="mini-empty-icon">${query?'🔍':'📋'}</div><div class="mini-empty-title">${query?'Eşleşen öğe bulunamadı':'Pano geçmişiniz boş'}</div><div class="mini-empty-desc">${query?'Farklı bir arama terimi deneyin.':'Metin, görsel veya bağlantı kopyaladığınızda burada görünecektir.'}</div></div>`;
}
function miniItemRow(it,idx){
 const isSelected=ui.miniActiveId===it.id;
 const numBadge=idx<9?`<span class="mini-num-badge">${idx+1}</span>`:'';
 const dateStr=formatMiniTime(it.createdAt);
 let contentHtml='';
 if(it.kind==='image'){
  const imgUrl=thumbnail(it);
  contentHtml=`<div class="mini-thumb-wrap">${imgUrl?`<img class="mini-thumb" src="${attr(imgUrl)}" alt="" loading="lazy">`:'<span class="mini-thumb-fallback">🖼️</span>'}</div><div class="mini-text-wrap"><div class="mini-item-title">${esc(title(it)||'Görsel')}</div><div class="mini-item-meta">${it.recording?'🎥 Video':'🖼️ Görsel'} · ${dateStr}</div></div>`;
 }else if(it.kind==='link'){
  contentHtml=`<div class="mini-link-icon">🔗</div><div class="mini-text-wrap"><div class="mini-item-title">${esc(title(it)||it.url)}</div><div class="mini-item-meta"><span class="mini-domain-tag">${esc(hostname(it.url)||'Web')}</span> · ${dateStr}</div></div>`;
 }else{
  const snippet=(it.text||'').trim();
  const firstLine=snippet.split('\n')[0].slice(0,80);
  contentHtml=`<div class="mini-text-icon">📝</div><div class="mini-text-wrap"><div class="mini-item-title">${esc(firstLine||'(Boş metin)')}</div><div class="mini-item-meta">${snippet.length} karakter · ${dateStr}</div></div>`;
 }
 return `<div class="mini-item ${isSelected?'selected':''}" data-id="${it.id}" data-action="mini-paste" title="Yapıştırmak için tıkla (Enter)"><div class="mini-item-leading">${numBadge}</div><div class="mini-item-body">${contentHtml}</div>${it.pinned?'<span class="mini-pinned-badge" title="Sabitlenmiş">📌</span>':''}<div class="mini-item-actions" onclick="event.stopPropagation()"><button class="mini-action-btn" data-action="mini-paste" data-id="${it.id}" title="Önceki uygulamaya yapıştır (Enter)">📥 Yapıştır</button><button class="mini-action-btn" data-action="mini-copy" data-id="${it.id}" title="Panoya kopyala (Ctrl+C)">📋</button><button class="mini-action-btn" data-action="mini-pin" data-id="${it.id}" title="${it.pinned?'Sabitlemeyi kaldır':'Sabitle'}">${it.pinned?'📌':'📍'}</button><button class="mini-action-btn mini-btn-danger" data-action="mini-trash" data-id="${it.id}" title="Sil">🗑️</button></div></div>`;
}
function switchMiniFilter(nextFilter){
 ui.miniFilter=nextFilter;
 const items=getMiniItems();
 ui.miniActiveId=items.length?items[0].id:null;
 const chipRow=document.querySelector('.mini-chips-row');
 if(chipRow){
  chipRow.querySelectorAll('.mini-chip').forEach(c=>c.classList.toggle('active',c.dataset.filter===ui.miniFilter));
 }
 const list=document.querySelector('.mini-list');
 if(list){
  const query=(ui.miniSearch||'').trim().toLowerCase();
  list.innerHTML=items.length?items.map((it,idx)=>miniItemRow(it,idx)).join(''):miniEmptyState(query,ui.miniFilter);
 }
 const sub=document.querySelector('.mini-subtitle');
 if(sub){
  const totalCount=state.items.filter(it=>!it.trashedAt).length;
  sub.textContent=`${items.length} / ${totalCount} öğe · Meta+V`;
 }
}
function miniWorkspace(){
 const items=getMiniItems();
 const filter=ui.miniFilter||'all';
 const query=ui.miniSearch||'';
 if(!ui.miniActiveId&&items.length){ui.miniActiveId=items[0].id;}
 const totalCount=state.items.filter(it=>!it.trashedAt).length;

 let cardStyle='';
 if(ui.miniPosition&&Number.isFinite(ui.miniPosition.x)&&Number.isFinite(ui.miniPosition.y)){
  const cardW=490,estimatedH=Math.min(520,Math.max(280,160+items.length*48));
  const screenW=ui.miniPosition.screenWidth||window.innerWidth||1920;
  const screenH=ui.miniPosition.screenHeight||window.innerHeight||1080;
  let left=Math.round(ui.miniPosition.x-cardW/2);
  left=Math.max(16,Math.min(left,screenW-cardW-16));
  let top;
  if(ui.miniPosition.y+14+estimatedH<=screenH-16){
   top=ui.miniPosition.y+14;
  }else if(ui.miniPosition.y-14-estimatedH>=16){
   top=ui.miniPosition.y-14-estimatedH;
  }else{
   top=Math.max(16,screenH-estimatedH-16);
  }
  cardStyle=`position:absolute;left:${left}px;top:${top}px;margin:0;transform:none;`;
 }
 return `<div class="mini-backdrop" data-action="hide"><div class="mini-card" style="${cardStyle}" role="dialog" aria-modal="true" aria-label="Mini Pano" onclick="event.stopPropagation()"><header class="mini-header"><div class="mini-title-group"><span class="mini-app-icon">📋</span><div class="mini-title-texts"><span class="mini-title">Pano Geçmişi</span><span class="mini-subtitle">${items.length} / ${totalCount} öğe · Meta+V</span></div></div><div class="mini-header-actions">${iconButton('cycle-theme','theme','Temayı Değiştir')}${iconButton('shelves','shelves','Askıyı Aç')}${iconButton('library','library','Kütüphaneyi Aç')}${iconButton('settings','settings','Ayarlar')}${iconButton('hide','close','Kapat (Esc)')}</div></header><div class="mini-search-row"><div class="mini-search-box"><span class="mini-search-icon">${icon('search')}</span><input type="text" id="mini-search-input" class="mini-search-input" placeholder="Panoda hızlıca ara… (yazmaya başlayın)" value="${esc(query)}" autocomplete="off" spellcheck="false">${query?'<button class="mini-search-clear" data-action="mini-clear-search" title="Temizle">✕</button>':''}</div></div><div class="mini-chips-row"><button class="mini-chip ${filter==='all'?'active':''}" data-action="mini-filter" data-filter="all">Tümü (${totalCount})</button><button class="mini-chip ${filter==='text'?'active':''}" data-action="mini-filter" data-filter="text">📝 Metin</button><button class="mini-chip ${filter==='image'?'active':''}" data-action="mini-filter" data-filter="image">🖼️ Görsel</button><button class="mini-chip ${filter==='link'?'active':''}" data-action="mini-filter" data-filter="link">🔗 Link</button><button class="mini-chip ${filter==='pinned'?'active':''}" data-action="mini-filter" data-filter="pinned">📌 Sabit</button></div><div class="mini-list" role="listbox" tabindex="0">${items.length?items.map((it,idx)=>miniItemRow(it,idx)).join(''):miniEmptyState(query,filter)}</div><footer class="mini-footer"><div class="mini-footer-hint"><span><kbd>1-9</kbd> Hızlı Yapıştır</span><span><kbd>↑↓</kbd> Seç</span><span><kbd>Enter</kbd> Yapıştır</span><span><kbd>Esc</kbd> Kapat</span></div>${items.length?'<button class="mini-clear-history-btn" data-action="clear-history" title="Kaydedilmemiş geçmişi temizle">'+icon('trash')+' Temizle</button>':''}</footer></div></div>`;
}
function shelves(staticSelection=false){const size=shelfPageSize();return `${searchHUD()}<main class="content shelves" style="--rows:${visibleKinds().length}" aria-label="Clipboard shelves">${visibleKinds().map(kind=>shelfRow(kind,size,staticSelection)).join('')}</main>`;}
function sidebar(){const scopes=[['all','All items','shelves'],['saved','My library','library'],['pinned','Pinned','pin'],['unorganized','Unorganized','folder'],['recent','Recent copies','history'],['trash','Trash','trash']],tags=[...new Set(state.items.filter(value=>!value.trashedAt).flatMap(value=>value.tags||[]))].sort(compareFolded);return `<aside class="sidebar" style="width:${ui.sidebarWidth}px;flex-basis:${ui.sidebarWidth}px" aria-label="${attr(t('Library navigation'))}"><div class="sidebar-heading">RavenBoard</div>${scopes.map(([scope,label,symbol])=>`<button data-action="scope" data-scope="${scope}" class="${ui.scope===scope?'active':'quiet'}">${icon(symbol)}${esc(t(label))}</button>`).join('')}<h2>${esc(t('Folders'))}</h2>${orderedFolders().map(folder=>{let depth=0,parent=folder.parentId;const visited=new Set([folder.id]);while(parent&&!visited.has(parent)){visited.add(parent);depth++;parent=state.folders.find(value=>value.id===parent)?.parentId;}return `<div class="folder-row"><button data-action="folder-scope" data-folder="${folder.id}" class="${ui.scope==='folder'&&ui.folder===folder.id?'active':'quiet'}" style="padding-left:${11+depth*14}px" title="${attr(folderPath(folder.id))}">${icon('folder')}${esc(folder.name)}</button><button class="quiet" data-action="folder-menu" data-folder="${folder.id}" aria-label="Folder actions">⋯</button></div>`;}).join('')}${button('new-folder','New folder','class="quiet"')}<h2>${esc(t('Tags'))}</h2>${tags.map(tag=>`<div class="tag-row"><button data-action="tag-scope" data-tag="${attr(tag)}" class="${ui.scope==='tag'&&ui.tag===tag?'active':'quiet'}"><span class="tag-dot"></span>${esc(tag)}</button><button class="quiet" data-action="tag-menu" data-tag="${attr(tag)}" aria-label="${attr(t('Tag actions'))}">⋯</button></div>`).join('')}</aside>`;}
function libraryHasFilters(){return !!(ui.favoritesOnly||ui.search||ui.type!=='all'||ui.days||ui.domain||ui.filterTags.length||ui.searchMode!=='all');}
function libraryEmpty(){const filtered=libraryHasFilters();return `<div class="empty library-empty"><strong>${esc(t(filtered?'No matching items':'Nothing here yet'))}</strong><span>${esc(t(ui.scope==='saved'&&!filtered?'Pin an item, or add a folder or tag to keep it here.':'Try another filter or view your recent copies.'))}</span>${filtered?button('clear-filters','Clear filters'):ui.scope==='saved'?button('scope-recent','View recent copies'):''}</div>`;}
const LIST_COLUMNS={title:{label:'Title',minimum:180,maximum:1200},kind:{label:'Type',minimum:70,maximum:400},tags:{label:'Tags',minimum:80,maximum:800},created:{label:'Added',minimum:100,maximum:500}};
function listColumnsStyle(){return Object.keys(LIST_COLUMNS).map(key=>`--list-${key}-width:${ui.listColumns[key]}px`).join(';');}
function libraryListHeader(){return `<div class="library-list-header" role="group" aria-label="${attr(t('Library columns'))}">${Object.entries(LIST_COLUMNS).map(([key,column])=>{const sorted=key==='title'?['title','titleDescending'].includes(ui.sort):key==='created'?['newest','oldest'].includes(ui.sort):false,ascending=ui.sort==='title'||ui.sort==='oldest',sortable=key==='title'||key==='created',label=t(column.label);return `<div class="library-column" data-column="${key}">${sortable?`<button class="quiet column-sort" data-action="sort-column" data-column="${key}" aria-pressed="${sorted}" title="${attr(label+' · '+t(sorted?(ascending?'Ascending':'Descending'):'Sort'))}"><span>${esc(label)}</span>${sorted?`<span class="sort-direction" aria-hidden="true">${ascending?'↑':'↓'}</span>`:''}</button>`:`<span>${esc(label)}</span>`}<span class="column-resize" data-list-column="${key}" role="separator" aria-orientation="vertical" tabindex="0" aria-valuemin="${column.minimum}" aria-valuemax="${column.maximum}" aria-valuenow="${ui.listColumns[key]}" aria-label="${attr(t('Resize')+' '+label)}"></span></div>`;}).join('')}</div>`;}
function resizeListColumn(column,width){const bounds=LIST_COLUMNS[column];if(!bounds)return;ui.listColumns={...ui.listColumns,[column]:Math.round(Math.max(bounds.minimum,Math.min(bounds.maximum,width)))};const table=document.querySelector('.library-table');table?.style?.setProperty?.('--list-'+column+'-width',ui.listColumns[column]+'px');const grip=document.querySelector('[data-list-column="'+column+'"]');grip?.setAttribute('aria-valuenow',String(ui.listColumns[column]));}
function library(){const values=libraryItems(),tags=[...new Set(state.items.filter(value=>!value.trashedAt).flatMap(value=>value.tags||[]))].sort(compareFolded);return `<main class="content library">${ui.sidebarVisible?sidebar()+`<div class="library-divider" data-library-divider="sidebar" role="separator" aria-orientation="vertical" aria-label="${attr(t('Resize navigation'))}"></div>`:''}<section class="library-main" aria-label="${attr(t('Library results'))}"><div class="library-controls"><div class="type-segments" role="group" aria-label="${attr(t('Type'))}">${[['allTypes','All types','all'],['images','Images','image'],['texts','Texts','text'],['links','Links','link']].map(([action,label,type])=>`<button class="quiet ${ui.type===type?'active':''}" data-action="${action}" aria-pressed="${ui.type===type}">${esc(t(label))}</button>`).join('')}</div><div class="grow"></div>${iconButton('pinnedOnly','pin','Show pinned items','aria-pressed="'+(ui.scope==='pinned'||ui.favoritesOnly)+'"')}${libraryHasFilters()?button('clear-filters','Clear filters','class="quiet clear-library-filters"'):''}<select id="sort-filter" aria-label="${attr(t('Sort'))}">${[['newest','Newest first'],['oldest','Oldest first'],['title','Title'],['titleDescending','Title, Z–A'],['copied','Last copied'],['relevance','Best match']].map(([value,label])=>`<option value="${value}" ${ui.sort===value?'selected':''}>${esc(t(label))}</option>`).join('')}</select></div>${['recent','unorganized'].includes(ui.scope)?`<p class="history-hint">${esc(t('Pins, folders and tags keep items beyond the history limit.'))}</p>`:''}${ui.filtersOpen?`<div class="library-filter-panel"><div class="filter-row"><label>${esc(t('Search in'))}<select id="search-mode-filter" aria-label="${attr(t('Search in'))}">${[['all','Text and visual content'],['text','Text only (including OCR)'],['visual','Visual content only']].map(([mode,label])=>`<option value="${mode}" ${ui.searchMode===mode?'selected':''}>${esc(t(label))}</option>`).join('')}</select></label><label>${esc(t('Added'))}<select id="date-filter" aria-label="${attr(t('Filter by date'))}"><option value="0">${esc(t('Any time'))}</option>${[7,30].map(days=>`<option value="${days}" ${ui.days===days?'selected':''}>${esc(t('Last '+days+' days'))}</option>`).join('')}</select></label><label class="domain-filter-label">${esc(t('Domain'))}<input id="domain-filter" data-focus="domain" value="${attr(ui.domain)}" placeholder="${attr(t('Domain, e.g. youtube.com'))}" aria-label="${attr(t('Domain filter'))}"></label></div>${tags.length?`<fieldset class="filter-tags"><legend>${esc(t('Tags (match all)'))}</legend>${tags.map(tag=>`<label><input type="checkbox" data-filter-tag="${attr(tag)}" ${ui.filterTags.includes(tag)?'checked':''}>${esc(tag)}</label>`).join('')}</fieldset>`:''}</div>`:''}<div class="library-results">${librarySearchStatus()?`<p class="library-search-status" role="status">${esc(librarySearchStatus())}</p>`:''}${ui.list?`<div class="library-table" style="${listColumnsStyle()}">${values.length?libraryListHeader():''}`:''}<div class="library-grid ${ui.list?'list':''}" tabindex="${values.length?-1:0}" role="listbox" aria-label="${attr(t('Library items'))}" aria-multiselectable="true">${values.length?values.map((value,index)=>card(value,index,true)).join(''):libraryEmpty()}</div>${ui.list?'</div>':''}</div></section>${ui.inspectorVisible?`<div class="library-divider" data-library-divider="inspector" role="separator" aria-orientation="vertical" aria-label="${attr(t('Resize details'))}"></div>`+inspector():''}</main>`;}
function inspectorValue(value,key){return inspectorDrafts.get(value.id)?.values[key]??value[key]??'';}
function queueInspectorDraft(key,value){const id=selectedIds().length===1?selectedIds()[0]:null;if(ui.view!=='library'||!id||!item(id))return;const draft=inspectorDrafts.get(id)||{values:{},revision:0};draft.values[key]=value;draft.revision++;inspectorDrafts.set(id,draft);clearTimeout(inspectorTimer);inspectorTimer=setTimeout(()=>void flushInspectorDrafts(),300);}
async function flushInspectorDrafts(){clearTimeout(inspectorTimer);if(inspectorSaving)return inspectorSaving;if(!inspectorDrafts.size)return true;const operation=(async()=>{while(inspectorDrafts.size){const [id,draft]=inspectorDrafts.entries().next().value,revision=draft.revision,values={...draft.values};const result=await command('details',{id,...values});if(!result){toast(t('Changes could not be saved; keep this draft open'));return false;}if(inspectorDrafts.get(id)?.revision===revision)inspectorDrafts.delete(id);}return true;})();inspectorSaving=operation;let result;try{result=await operation;}finally{inspectorSaving=null;render();}return result;}
function inspector(){
 const ids=selectedIds(),value=ids.length===1?item(ids[0]):null;
 const trash=ui.scope==='trash',allPinned=ids.length>0&&ids.every(id=>item(id)?.pinned),primary=`<div class="note-actions inspector-primary-actions">${button('copy','Copy')}${trash?'':button('pin',allPinned?'Unpin':'Pin')}</div>`;
 const retry=value&&inspectorDrafts.has(value.id)?button('save-inspector-draft','Save',`class="detail-save" ${inspectorSaving?'disabled':''}`):'';
 const detail=value?`<div class="inspector-kind">${icon(value.kind)}${esc(t(TITLES[value.kind]))}${iconButton('preview','expand','Preview')}</div><input id="detail-name" data-detail-id="${attr(value.id)}" class="inspector-title" data-focus="detail-name" value="${attr(inspectorValue(value,'name'))}" placeholder="${attr(title(value)||t('Name this item'))}" aria-label="${attr(t('Name'))}">${primary}${retry}
  ${value.kind==='text'?`<label for="detail-text">${esc(t('Content'))}</label><textarea id="detail-text" data-detail-id="${attr(value.id)}" data-focus="detail-text" rows="8">${esc(inspectorValue(value,'text'))}</textarea>`:''}
  ${value.kind==='link'?`<p class="inspector-url">${esc(value.url)}</p><div class="note-actions">${button('open','Open in browser')}${button('refresh-link','Refresh link preview',`data-id="${attr(value.id)}"`)}</div>`:value.kind==='image'?`<div class="note-actions">${button('open-item-file','Open file',`data-id="${attr(value.id)}"`)}${`<button data-action="google-lens" data-id="${attr(value.id)}">${icon('lens')}<span>${esc(t('Google Lens'))}</span></button>`}</div>`:''}
  <section class="inspector-section"><h3>${esc(t('Folders'))}</h3>${sortedFolders().filter(folder=>value.folderIds?.includes(folder.id)).map(({id:folderId})=>`<div class="membership">${icon('folder')}<span>${esc(folderPath(folderId))}</span>${iconButton('remove-item-folder','close','Remove from folder',`data-id="${attr(value.id)}" data-folder="${attr(folderId)}"`)}</div>`).join('')}${trash?'':button('add-to-folder','Add to folder')}</section>
  <section class="inspector-section"><h3>${esc(t('Tags'))}</h3>${(value.tags||[]).map(tag=>`<div class="membership">${icon('tag')}<span>#${esc(tag)}</span>${iconButton('remove-item-tag','close','Remove tag',`data-id="${attr(value.id)}" data-tag="${attr(tag)}"`)}</div>`).join('')}${trash?'':button('tag','Add tags')}</section>
  <label for="detail-note">${esc(t('Note'))}</label><textarea id="detail-note" data-detail-id="${attr(value.id)}" data-focus="detail-note" rows="4">${esc(inspectorValue(value,'note'))}</textarea><p>${esc(new Date(value.createdAt).toLocaleString())}</p>`:`<h2>${esc(selectedLabel(ids.length))}</h2>${primary}${trash?'':`<div class="note-actions">${button('add-to-folder','Add to folder')}${button('tag','Add tags')}</div>`}`;
 const secondary=`<div class="note-actions inspector-secondary-actions">${!value?.retainedAt&&ui.scope!=='trash'?button('retain','Save to library'):''}${button('export','Export copies')}${ui.scope==='trash'?button('restore','Restore')+button('delete','Delete permanently','class="danger"'):button('trash','Move to Trash','class="danger"')}</div>`;
 return `<aside class="inspector" style="width:${ui.inspectorWidth}px;flex-basis:${ui.inspectorWidth}px" aria-label="${attr(t('Item details'))}">${!ids.length?`<div class="inspector-empty">${icon('details')}<p>${esc(t('Select an item to view its details'))}</p></div>`:detail+secondary}</aside>`;
}
function settingRow(label,control,description='') { return `<div class="setting-row"><div class="setting-description"><strong>${esc(t(label))}</strong>${description?`<small>${esc(description)}</small>`:''}</div>${control}</div>`; }
function toggle(name,label,description='') {return settingRow(label,`<input type="checkbox" data-setting="${name}" data-focus="settings-${name}" ${state.settings[name]?'checked':''} aria-label="${attr(t(label))}">`,description);}
function unsavedHistoryCandidates(kind=ui.historyCleanupKind){return state.items.filter(value=>!value.trashedAt&&!saved(value)&&(kind==='all'||value.kind===kind));}
function settings() { const section=ui.settingsTab;const s=state.settings;let body='';if(section==='general')body=`<div class="settings-group">${settingRow('Language',`<select data-setting="language">${[['system','System language'],['en','English'],['tr','Türkçe'],['es','Español'],['fr','Français'],['pt-BR','Português (Brasil)'],['az','Azərbaycanca'],['zh-Hans','简体中文'],['ja','日本語'],['ko','한국어']].map(([code,label])=>`<option value="${code}" ${(s.language||'system')===code?'selected':''}>${esc(code==='system'?t(label):label)}</option>`).join('')}</select>`)}${settingRow('Colors',`<select data-setting="theme">${[['soft','Omarchy Gold & Night'],['edna','Edna Dark'],['neutral','Omarchy Nord & Emerald'],['catppuccin','Omarchy Catppuccin Mocha'],['rosepine','Omarchy Rosé Pine & Mars']].map(([code,label])=>`<option value="${code}" ${(s.theme||'soft')===code?'selected':''}>${esc(t(label))}</option>`).join('')}</select>`)}${settingRow('Card size',`<select data-setting="cardSize">${['small','medium','large'].map(size=>`<option value="${size}" ${(s.cardSize||'medium')===size?'selected':''}>${esc(t(size[0].toUpperCase()+size.slice(1)))}</option>`).join('')}</select>`)}${toggle('openAfterScreenshot','Open after screenshot','Focus the captured image immediately so Enter and Space work.')}${toggle('openAtTopEdge','Open at top screen edge','Show the line when the pointer rests on the top edge of the screen.')}${toggle('sounds','Sounds')}${toggle('launchAtLogin','Launch at login','Start hidden in the system tray.')}</div><div class="settings-group">${KINDS.map(kind=>settingRow(TITLES[kind],`<input type="checkbox" data-visible-kind="${kind}" data-focus="settings-visible-${kind}" ${visibleKinds().includes(kind)?'checked':''} aria-label="${attr(t(TITLES[kind]))}">`)).join('')}</div>`;
 else if(section==='sources')body=`<div class="settings-group">${toggle('captureImages','Capture copied images')}${toggle('captureText','Capture copied text','Text copies never open the shelves automatically.')}${toggle('captureLinks','Capture copied links','A standalone URL becomes a link; paragraphs remain text.')}${toggle('fetchLinkMetadata','Fetch link titles and thumbnails','Optional network access to the linked public website or YouTube.')}${toggle('indexImages','Recognize text in new images','On-device OCR indexes new images for search.')}</div><div class="settings-group">${(s.watchFolders||[]).map(folder=>settingRow(folder,`<button data-action="remove-watch-folder" data-path="${attr(folder)}">×</button>`)).join('')}${settingRow('Watch image folders',button('choose-watch-folder','Add folder'),'External originals stay in place.')}</div><p>Private clipboard markers are ignored. YouTube/site metadata may contact the public linked website; OCR runs locally.</p>`;
 else if(section==='history')body=`<div class="settings-group">${KINDS.map(kind=>settingRow(TITLES[kind],`<select data-retention="${kind}" aria-label="${attr(t(TITLES[kind]))}">${[1,3,7,15,30,0].map(days=>`<option value="${days}" ${Number(s.retentionDays[kind])===days?'selected':''}>${esc(days?t('Keep for %d days').replace('%d',String(days)):t('Keep forever'))}</option>`).join('')}</select>`)).join('')}</div><div class="settings-group">${settingRow('Copies to clear',`<select id="history-cleanup-kind" aria-label="${attr(t('Copies to clear'))}">${[['all','All types'],...KINDS.map(kind=>[kind,TITLES[kind]])].map(([kind,label])=>`<option value="${kind}" ${ui.historyCleanupKind===kind?'selected':''}>${esc(t(label))}</option>`).join('')}</select>`)}<p data-history-cleanup-count role="status">${esc(t('%d unsaved copies').replace('%d',String(unsavedHistoryCandidates().length)))}</p>${button('clear-history','Clear unsaved copies…',unsavedHistoryCandidates().length?'':'disabled')}</div><p>${esc(t('Unsaved copies expire to recoverable Trash. Saved items and original files are kept.'))}</p>`;
 else if(section==='shortcuts')body=`<p>Windows uses Control for copy, paste and app commands. Record a combination or turn an action off. Letter keys work only while browsing.</p><div class="settings-group">${Object.entries({toggle:'',mini:'',search:'',library:'',copyLatest:'',screenshot:'',...s.shortcuts}).map(([action,key])=>settingRow(({toggle:'Show or hide the line',mini:'Open mini clipboard (Alt+Meta+V)',search:'Search shelves from other apps',library:'Open library',copyLatest:'Copy latest image',screenshot:'Screenshot'})[action]||action,`<button id="settings-record-global-${action}" class="key-record" data-action="record-global" data-key-action="${action}">${esc(key||t('Off'))}</button> <button class="quiet" data-action="disable-global" data-key-action="${action}" ${key?'':'disabled'}>${esc(t('Off'))}</button>`)).join('')}</div><input class="shortcut-filter" id="shortcut-filter" data-focus="shortcut-filter" placeholder="Find shortcut…" value="${attr(ui.shortcutsQuery)}"><div class="shortcut-grid">${Object.keys(DEFAULT_KEYS).filter(action=>fold(ACTION_TITLES[action]+' '+t(ACTION_TITLES[action])).includes(fold(ui.shortcutsQuery))).map(action=>settingRow(ACTION_TITLES[action],`<button id="settings-record-local-${action}" class="key-record" data-action="record-local" data-key-action="${action}">${esc(shortcutSettingLabel(action)||t('Off'))}</button>`)).join('')}</div><button data-action="reset-local-shortcuts">${esc(t('Reset'))}</button>`;
 else if(section==='updates'&&state.update?.githubChannel){const update=state.update||{},busy=!!update.busy;body=`<div class="settings-group">${settingRow('App updates',button('check-updates',busy?'Working…':'Check for updates',busy?'disabled':''),update.message||`GitHub (cdokuro/clipboardline) · v${state.version}`)}${update.checkedAt?settingRow('Last successful check',`<span>${esc(new Date(update.checkedAt).toLocaleString())}</span>`):''}${update.status==='available'&&update.availableVersion?settingRow('v'+update.availableVersion,button('open-update-release','Open on GitHub','class="primary"'),t('Update available')):''}${update.error?`<p class="warning" role="status">${esc(update.error)}</p>`:''}</div><p>Linux & Windows sürümleri GitHub (<code>cdokuro/clipboardline</code>) üzerinden otomatik kontrol edilir; yeni sürüm yayınlandığında bildirim gösterilir.</p>`;}
 else if(section==='updates'&&state.update?.supported===false){body=`<div class="settings-group">${settingRow('App updates',button('check-updates','Check for updates','disabled'),t(state.update.message||'This Linux build updates from its own repository (feat/linux-support). The Windows update channel is turned off.'))}</div><p>${esc(t('Linux builds are updated from the source repository, not by the Windows installer.'))}</p>`;}
 else if(section==='updates'){const update=state.update||{},busy=update.busy||['checking','downloading','installing'].includes(update.status);body=`<div class="settings-group">${toggle('autoCheckUpdates','Automatically check for updates','Checks at launch and hourly. New releases are announced; installation requires your click.')}${settingRow('App updates',button('check-updates',busy?'Working…':'Check for updates',busy?'disabled':''),update.message||'Signed public updates; no account or token required.')}${update.checkedAt?settingRow('Last successful check',`<span>${esc(new Date(update.checkedAt).toLocaleString())}</span>`):''}${update.canInstall||['available','ready'].includes(update.status)?settingRow(update.availableVersion||update.version||'New version',button('install-update',update.status==='ready'?'Install and reopen':'Update and reopen',busy?'disabled class="primary"':'class="primary"'),'Your Library, history and settings stay on this PC.'):''}${update.error?`<p class="warning" role="status">${esc(update.error)}</p>`:''}</div><p>Windows uses its own signed installer channel. Download integrity is checked before the app is replaced.</p>`;}
 else body=`<h2>RavenBoard ${esc(state.version)}</h2><p>Local clipboard shelves and a saved library for Windows.</p><div class="settings-group">${settingRow('Source ancestry','Tendedero · MIT','Based on Alejandro Buján’s Tendedero; separate name and artwork.')}${settingRow('RavenBoard additions','Search, organization and image tools','Extended with shared OCR search, pinning and naming, folders and tags, image markup and crop.')}${settingRow('Recognition','Tesseract OCR','English and Turkish recognition runs on this PC.')}</div><p>${esc(t('OCR and visual image search run locally on this PC. Image contents are not sent to a service.'))}</p>`;
 return `<main class="content settings"><aside class="settings-tabs" aria-label="Settings sections"><div class="settings-identity">${icon('copy')}<strong>RavenBoard</strong><small>${esc(state.version)}</small></div>${[['general','General'],['sources','Sources'],['history','History'],['shortcuts','Keyboard shortcuts'],['updates','Updates'],['about','About']].map(([key,label])=>`<button class="${section===key?'active':'quiet'}" data-action="settings-tab" data-tab="${key}">${esc(t(label))}</button>`).join('')}</aside><section class="settings-main"><h1>${esc(t(section==='shortcuts'?'Keyboard shortcuts':section[0].toUpperCase()+section.slice(1)))}</h1>${state.needsDeletionCleanup?`<div class="settings-group" role="status">${settingRow('Deletion cleanup',button('retry-cleanup','Retry cleanup',ui.cleanupBusy?'disabled':''),state.message||'Some backup or media cleanup is still pending. Retry to finish the permanent deletion.')}</div>`:''}${body}</section></main>`; }
// A background packet rebuilds the main tree; retain each pane's viewport only
// while its logical context is unchanged. Explicit keyboard reveal runs later.
let renderedScrollContexts=new Map();
function scrollContexts(){
 const contexts=new Map();if(state.windowVisible===false)return contexts;
 const key=value=>JSON.stringify([ui.view,...value]);
 if(ui.view==='library'){
  contexts.set('.library-results',key(['results',ui.scope,ui.scope==='folder'?ui.folder:null,ui.scope==='tag'?ui.tag:null,ui.favoritesOnly,ui.type,ui.search,ui.searchMode,ui.days,ui.domain,[...ui.filterTags].sort(),ui.sort,ui.list]));
  contexts.set('.sidebar',key(['navigation']));
  const selected=selectedIds().slice().sort(),details=key(['details',selected]);contexts.set('.inspector',details);contexts.set('#detail-text',details);contexts.set('#detail-note',details);
 }else if(ui.view==='settings'){
  contexts.set('.settings-main',key(['settings',ui.settingsTab,ui.settingsTab==='shortcuts'?ui.shortcutsQuery:'']));contexts.set('.settings-tabs',key(['settings-navigation']));
 }else if(ui.view==='shelves')for(const kind of visibleKinds())contexts.set(`.shelf[data-shelf="${kind}"] .cards`,key(['shelf',kind,ui.pages[kind],ui.search,ui.pinned[kind],visibleKinds()]));
 return contexts;
}
function captureScrollPositions(){const positions=[];for(const [selector,key]of renderedScrollContexts){const node=root.querySelector(selector);if(node)positions.push({selector,key,top:node.scrollTop||0,left:node.scrollLeft||0});}return positions;}
function restoreScrollPositions(positions){const contexts=scrollContexts();for(const {selector,key,top,left}of positions){if(contexts.get(selector)!==key)continue;const node=root.querySelector(selector);if(!node)continue;node.scrollTop=Math.max(0,Math.min(top,Math.max(0,node.scrollHeight-node.clientHeight)));node.scrollLeft=Math.max(0,Math.min(left,Math.max(0,node.scrollWidth-node.clientWidth)));}renderedScrollContexts=contexts;}
// Keep the focused inspector field and its editing ancestors connected. Chromium
// loses native undo if the field is detached or moved to another editing root.
function renderWithActiveInspector(html,focused,reuse){
 if(!reuse)return false;
 const inspector=focused.closest('.inspector'),library=inspector?.parentElement,shell=library?.parentElement;
 if(!inspector||!library?.classList.contains('library')||!shell?.classList.contains('shell'))return false;
 const template=document.createElement('template');template.innerHTML=html;
 const nextShell=template.content.querySelector('.shell'),nextLibrary=nextShell?.querySelector('.library'),nextInspector=nextLibrary?.querySelector('.inspector'),nextField=nextInspector?.querySelector('#'+focused.id);
 if(nextField?.dataset.detailId!==focused.dataset.detailId||focused.parentElement!==inspector||nextField.parentElement!==nextInspector)return false;
 for(const node of [...inspector.childNodes])if(node!==focused)node.remove();
 let afterField=false;for(const node of [...nextInspector.childNodes]){if(node===nextField){afterField=true;continue;}if(afterField)inspector.appendChild(node);else inspector.insertBefore(node,focused);}
 for(const attribute of [...nextInspector.attributes])if(inspector.getAttribute(attribute.name)!==attribute.value)inspector.setAttribute(attribute.name,attribute.value);
 for(const attribute of [...nextField.attributes])if(attribute.name!=='value'&&focused.getAttribute(attribute.name)!==attribute.value)focused.setAttribute(attribute.name,attribute.value);
 for(const node of [...library.childNodes])if(node!==inspector)node.remove();
 for(const node of [...nextLibrary.childNodes])if(node!==nextInspector)library.insertBefore(node,inspector);
 for(const node of [...shell.childNodes])if(node!==library)node.remove();
 let afterLibrary=false;for(const node of [...nextShell.childNodes]){if(node===nextLibrary){afterLibrary=true;continue;}if(afterLibrary)shell.appendChild(node);else shell.insertBefore(node,library);}
 return true;
}
let lastShelfMarkup=null,lastShelfFrame=null,lastShelfRows=new Map();
const shelfMediaSignatures=new WeakMap();
function shelfMediaSignature(value){if(!shelfMediaSignatures.has(value))shelfMediaSignatures.set(value,JSON.stringify([value.id,value.mediaRevision,value.updatedAt,value.crop,value.annotations,value.sourceFingerprint]));return shelfMediaSignatures.get(value);}
function sameShelfMedia(left,right){return left?.length===right.length&&left.every((value,index)=>value===right[index]);}
function renderShelfTree(html){
 if(ui.view!=='shelves'){lastShelfMarkup=null;lastShelfFrame=null;lastShelfRows.clear();return false;}
 const shelfRoot=root.querySelector('.shelves'),kinds=visibleKinds(),size=shelfPageSize(),previousRows=lastShelfRows;
 // Managed image URLs remain stable after edits. Include the visible image's
 // edit state so crop/markup or regenerated link thumbnails cannot reuse pixels
 // from the previous revision even when their displayed title did not change.
 const media=new Map(kinds.map(kind=>[kind,rowItems(kind).slice((ui.pages[kind]||0)*size,((ui.pages[kind]||0)+1)*size).filter(value=>value.kind!=='text').map(shelfMediaSignature)]));
 const sameMarkup=lastShelfMarkup===html;lastShelfMarkup=html;
 if(shelfRoot&&sameMarkup&&kinds.every(kind=>sameShelfMedia(previousRows.get(kind)?.media,media.get(kind))))return true;
 // Generate content keys with the same renderer, excluding only selection.
 // New data, pages, language and controls always invalidate the affected row.
 const frame=JSON.stringify([kinds,searchHUD()]),rows=new Map(kinds.map(kind=>[kind,{html:shelfRow(kind,size,true),media:media.get(kind)}])),sameFrame=lastShelfFrame===frame;lastShelfRows=rows;lastShelfFrame=frame;
 if(!shelfRoot||!sameFrame)return false;
 for(const kind of kinds)if(previousRows.get(kind)?.html!==rows.get(kind).html||!sameShelfMedia(previousRows.get(kind)?.media,rows.get(kind).media)){
  const current=shelfRoot.querySelector(`.shelf[data-shelf="${kind}"]`),template=document.createElement('template');template.innerHTML=rows.get(kind).html;
  const next=template.content?.firstElementChild;if(!current||!next)return false;current.replaceWith(next);
 }
 return true;
}
function updateShelfSelection(){
 if(ui.view!=='shelves')return;const shelfRoot=root.querySelector('.shelves');if(!shelfRoot)return;
 for(const row of shelfRoot.querySelectorAll('.shelf'))row.classList.toggle('active-shelf',row.dataset.shelf===ui.active);
 for(const card of shelfRoot.querySelectorAll('.card')){
  const id=card.dataset.itemId,selected=ui.selected.has(id);card.classList.toggle('focused',id===ui.focus);card.classList.toggle('selected',selected);
  if(card.getAttribute('aria-selected')!==String(selected))card.setAttribute('aria-selected',String(selected));
 }
}
function initCaptureSession(pending){
 if(!pending||ui.captureSession?.id===pending.id)return;
 const image=new Image();
 image.crossOrigin='anonymous';
 // doc holds annotations, crop, selection and undo/redo; crop gestures stay in this adapter.
 const session={id:pending.id,dataUrl:pending.dataUrl,width:pending.width||window.innerWidth||1920,height:pending.height||window.innerHeight||1080,base:image,tool:'crop',doc:annotationEngine.createDocument(),style:{...annotationEngine.DEFAULT_STYLE},zoom:1,pan:{x:0,y:0},busy:false,signaledReady:false};
 ui.captureSession=session;
 const signalReady=()=>{if(session.signaledReady||ui.captureSession!==session)return;session.signaledReady=true;setTimeout(()=>{if(ui.captureSession===session&&api?.captureReady)api.captureReady(session.id);},16);};
 image.onload=()=>{if(ui.captureSession===session){session.width=image.naturalWidth||session.width;session.height=image.naturalHeight||session.height;drawCaptureCanvas();signalReady();}};
 image.onerror=()=>{signalReady();};
 image.src=pending.dataUrl;
}
function updateCaptureTransform(){
 const session=ui.captureSession,doc=document.getElementById('capture-document'),badge=document.getElementById('capture-zoom-badge');
 if(!session)return;
 if(doc)doc.style.transform=`translate(${session.pan.x}px,${session.pan.y}px) scale(${session.zoom})`;
 if(badge)badge.textContent=`${Math.round((session.zoom||1)*100)}%`;
}
function setCaptureZoom(nextZoom){
 const session=ui.captureSession;if(!session)return;
 session.zoom=Math.min(5,Math.max(0.5,Number(nextZoom.toFixed(2))));
 if(Math.abs(session.zoom-1)<0.03){session.zoom=1;session.pan={x:0,y:0};}
 updateCaptureTransform();
}
function captureWorkspace(){
 const session=ui.captureSession||{width:window.innerWidth||1920,height:window.innerHeight||1080,tool:'crop',doc:annotationEngine.createDocument(),style:{...annotationEngine.DEFAULT_STYLE},zoom:1,pan:{x:0,y:0},busy:false};
 const crop=captureCrop(session);
 const sizeText=crop?`${Math.round(crop.width)} × ${Math.round(crop.height)} px`:`${t('Full screen')} · ${session.width} × ${session.height} px`;
 const tools=[['crop','crop','Select area'],['select','select','Select annotation'],['pen','edit','Pen'],['marker','marker','Marker'],['rectangle','rectangle','Rectangle'],['ellipse','ellipse','Ellipse'],['arrow','arrow','Arrow'],['line','line','Line'],['text','text','Text annotation'],['number','number','Number stamp'],['blur','blur','Blur'],['pixelate','pixelate','Pixelate']].map(([tool,symbol,label])=>iconButton('capture-tool',symbol,label,`data-tool="${tool}" aria-pressed="${session.tool===tool}"`)).join('');
 return `<main class="content capture-workspace" id="capture-workspace" aria-label="${attr(t('Screenshot'))}"><div class="capture-topbar-tools" id="capture-topbar-tools" role="toolbar" aria-label="${attr(t('Annotation tools'))}">${tools}<span class="divider"></span>${markupStyleControls(session,name=>CAPTURE_CONTROL_IDS[name])}<span class="divider"></span>${iconButton('capture-undo','undo','Undo',session.doc.history.length?'':'disabled')}${iconButton('capture-redo','redo','Redo',session.doc.redo.length?'':'disabled')}<span class="divider"></span><span class="capture-size-badge" id="capture-size-badge">${esc(sizeText)}</span></div><div class="capture-stage" id="capture-stage"><div class="capture-document" id="capture-document" style="transform:translate(${session.pan.x}px,${session.pan.y}px) scale(${session.zoom||1})"><canvas id="capture-canvas" width="${session.width}" height="${session.height}" tabindex="0" aria-label="${attr(t('Screenshot'))}"></canvas></div></div><div class="capture-toolbar" id="capture-toolbar" role="toolbar" aria-label="${attr(t('Screenshot'))}">${iconButton('capture-zoom-out','zoomOut','Zoom out')}<button data-action="capture-zoom-reset" class="quiet zoom-badge" id="capture-zoom-badge" title="${attr(t('Reset zoom'))}">${Math.round((session.zoom||1)*100)}%</button>${iconButton('capture-zoom-in','zoomIn','Zoom in')}<button data-action="capture-fullscreen" class="quiet" title="${attr(t('Full screen'))}">${icon('expand')}<span>${esc(t('Full screen'))}</span></button><span class="divider"></span><button data-action="capture-lens" class="capture-lens-btn" title="${attr(t('Search with Google Lens'))}" ${session.busy?'disabled':''}>${icon('lens')}<span>${esc(t('Google Lens'))}</span><kbd>Ctrl+G</kbd></button><span class="divider"></span><button data-action="capture-output" data-output="save" class="quiet" ${session.busy?'disabled':''}><span>${esc(t('Save'))}</span><kbd>Ctrl+S</kbd></button><button data-action="capture-output" data-output="saveAs" class="quiet" ${session.busy?'disabled':''}><span>${esc(t('Save As…'))}</span></button><button data-action="capture-output" data-output="extractText" class="quiet" ${session.busy?'disabled':''}><span>${esc(t('Extract text'))}</span></button><button data-action="capture-output" data-output="scanCode" class="quiet" ${session.busy?'disabled':''}><span>${esc(t('Scan barcode or QR code'))}</span></button><button data-action="capture-output-menu" class="quiet" aria-haspopup="menu" ${session.busy?'disabled':''}><span>${esc(t('Export'))}</span><kbd>Ctrl+E</kbd></button><span class="divider"></span><button data-action="cancel-capture" class="danger">${icon('close')}<span>${esc(t('Cancel'))}</span><kbd>Esc</kbd></button><button data-action="commit-capture" class="primary" ${session.busy?'disabled':''}>${icon('check')}<span>${esc(t('Save to line'))}</span><kbd>Enter</kbd></button></div></main>`;
}
function drawCaptureCanvas(){
 const session=ui.captureSession,canvas=document.getElementById('capture-canvas');
 if(!session||!canvas)return;
 const width=session.base?.naturalWidth||session.width||1920,height=session.base?.naturalHeight||session.height||1080;
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
 const c=canvas.getContext('2d');
 c.clearRect(0,0,width,height);
 if(session.base?.complete&&session.base.naturalWidth)c.drawImage(session.base,0,0,width,height);
 annotationEngine.drawAnnotations(c,session.doc.annotations,{base:session.base,clip:captureClip(session,width,height)});
 const crop=session.doc.crop;
 if(crop&&crop.width>=2&&crop.height>=2){
  c.save();
  c.fillStyle='rgba(0, 0, 0, 0.56)';
  c.fillRect(0,0,width,crop.y);
  c.fillRect(0,crop.y+crop.height,width,height-crop.y-crop.height);
  c.fillRect(0,crop.y,crop.x,crop.height);
  c.fillRect(crop.x+crop.width,crop.y,width-crop.x-crop.width,crop.height);
  c.strokeStyle='#3b9bff';
  c.lineWidth=Math.max(2,width/640);
  c.strokeRect(crop.x,crop.y,crop.width,crop.height);
  c.strokeStyle='rgba(255, 255, 255, 0.25)';
  c.lineWidth=1;
  c.beginPath();
  c.moveTo(crop.x+crop.width/3,crop.y);c.lineTo(crop.x+crop.width/3,crop.y+crop.height);
  c.moveTo(crop.x+crop.width*2/3,crop.y);c.lineTo(crop.x+crop.width*2/3,crop.y+crop.height);
  c.moveTo(crop.x,crop.y+crop.height/3);c.lineTo(crop.x+crop.width,crop.y+crop.height/3);
  c.moveTo(crop.x,crop.y+crop.height*2/3);c.lineTo(crop.x+crop.width,crop.y+crop.height*2/3);
  c.stroke();
  const size=Math.max(9,width/120);
  for(const [x,y]of[[crop.x,crop.y],[crop.x+crop.width/2,crop.y],[crop.x+crop.width,crop.y],[crop.x,crop.y+crop.height/2],[crop.x+crop.width,crop.y+crop.height/2],[crop.x,crop.y+crop.height],[crop.x+crop.width/2,crop.y+crop.height],[crop.x+crop.width,crop.y+crop.height]]){
   c.fillStyle='#ffffff';c.fillRect(x-size/2,y-size/2,size,size);
   c.strokeStyle='#087ce8';c.strokeRect(x-size/2,y-size/2,size,size);
  }
  c.restore();
 }else{
  c.save();
  c.fillStyle='rgba(0, 0, 0, 0.22)';
  c.fillRect(0,0,width,height);
  c.restore();
 }
 drawSelectionOutline(c,session.doc,width);
 drawCaptureMagnifier(c,session,width,height);
 const badge=document.getElementById('capture-size-badge');
 if(badge)badge.textContent=captureCrop(session)?`${Math.round(crop.width)} × ${Math.round(crop.height)} px`:`${t('Full screen')} · ${width} × ${height} px`;
}
// One repaint per animation frame, like the Library editor's drawEditor.
function scheduleCaptureDraw(){
 const session=ui.captureSession;if(!session||session.redrawPending)return;
 session.redrawPending=true;
 requestAnimationFrame(()=>{session.redrawPending=false;if(ui.captureSession===session)drawCaptureCanvas();});
}
// Shift during a crop drag: a 4x patch of the decoded screenshot beside the pointer, painted in the same frame.
function drawCaptureMagnifier(c,session,width,height){
 const m=session.magnifier,base=session.base;
 if(!m||!base?.complete||!base.naturalWidth)return;
 const canvas=document.getElementById('capture-canvas'),scale=width/Math.max(1,canvas?.getBoundingClientRect().width||width);
 const size=140*scale,zoom=4,src=size/zoom,offset=24*scale;
 let dx=m.x+offset,dy=m.y+offset;
 if(dx+size>width)dx=m.x-offset-size;
 if(dy+size>height)dy=m.y-offset-size;
 dx=Math.max(0,dx);dy=Math.max(0,dy);
 const sx=Math.max(0,Math.min(width-src,m.x-src/2)),sy=Math.max(0,Math.min(height-src,m.y-src/2));
 c.save();
 c.beginPath();c.rect(dx,dy,size,size);c.clip();
 c.imageSmoothingEnabled=false;
 c.drawImage(base,sx,sy,src,src,dx,dy,size,size);
 const cx=dx+(m.x-sx)/src*size,cy=dy+(m.y-sy)/src*size;
 c.strokeStyle='#ff3b30';c.lineWidth=Math.max(1,scale);
 c.beginPath();c.moveTo(cx,dy);c.lineTo(cx,dy+size);c.moveTo(dx,cy);c.lineTo(dx+size,cy);c.stroke();
 c.restore();
 c.save();c.strokeStyle='#ffffff';c.lineWidth=Math.max(2,2*scale);c.strokeRect(dx,dy,size,size);c.restore();
}
function captureCanvasPoint(event){
 const canvas=document.getElementById('capture-canvas');
 if(!canvas)return{x:0,y:0};
 const rect=canvas.getBoundingClientRect();
 return{x:Math.max(0,Math.min(canvas.width,(event.clientX-rect.left)/Math.max(1,rect.width)*canvas.width)),y:Math.max(0,Math.min(canvas.height,(event.clientY-rect.top)/Math.max(1,rect.height)*canvas.height))};
}
// A crop smaller than 8px means full screen. Blur/pixelate sample the decoded screenshot
// inside that crop (else the whole image); the preview and the committed PNG share both.
function captureCrop(session){const crop=session.doc.crop;return crop&&crop.width>=8&&crop.height>=8?crop:null;}
function captureClip(session,width,height){return captureCrop(session)||{x:0,y:0,width,height};}
// Spec S4: double-click commits only inside the selection (the crop as it was before the
// double-click's presses); with no crop the whole screen is the selection.
function captureDoubleClickCommits(session,event){
 if(!['crop','select','none'].includes(session.tool))return false;
 const press=session.tool==='crop'&&session.cropPress&&Date.now()-session.cropPress.time<1000?session.cropPress:null;
 const crop=press?press.before:session.doc.crop;
 return !(crop&&crop.width>=8&&crop.height>=8)||within(captureCanvasPoint(event),crop);
}
function stepCaptureHistory(redo=false){const session=ui.captureSession;if(session)session.keyNudge=false;if(session&&(redo?annotationEngine.redo:annotationEngine.undo)(session.doc))render();}
// Same shift as a select-tool move: x/y and every pen/marker point.
function offsetCaptureAnnotations(annotations,dx,dy){return annotations.map(value=>{const a=JSON.parse(JSON.stringify(value));if(Number.isFinite(a.x))a.x-=dx;if(Number.isFinite(a.y))a.y-=dy;if(Array.isArray(a.points))a.points=a.points.map(p=>({x:p.x-dx,y:p.y-dy}));return a;});}
function capturePayload(session){
 let dataUrl=session.dataUrl,extra={};
 const width=session.base?.naturalWidth||session.width,height=session.base?.naturalHeight||session.height;
 const crop=captureCrop(session),annotations=session.doc.annotations;
 if(session.base?.complete&&session.base.naturalWidth&&(crop||annotations.length)){
  const full=document.createElement('canvas');full.width=width;full.height=height;
  const c=full.getContext('2d');c.drawImage(session.base,0,0,width,height);
  annotationEngine.drawAnnotations(c,annotations,{base:session.base,clip:captureClip(session,width,height)});
  const rx=crop?Math.max(0,Math.round(crop.x)):0,ry=crop?Math.max(0,Math.round(crop.y)):0;
  const rw=crop?Math.max(1,Math.min(width-rx,Math.round(crop.width))):width,rh=crop?Math.max(1,Math.min(height-ry,Math.round(crop.height))):height;
  const region=source=>{if(!crop)return source;const out=document.createElement('canvas');out.width=rw;out.height=rh;out.getContext('2d').drawImage(source,rx,ry,rw,rh,0,0,rw,rh);return out;};
  dataUrl=region(full).toDataURL('image/png');
  // Editable document: the clean (cropped) base plus annotations in its coordinates. Only the
  // rect goes along; main cuts the original from its own screenshot after clipboard + hide (Q2).
  if(annotations.length)extra={originalRect:{x:rx,y:ry,width:rw,height:rh},annotations:offsetCaptureAnnotations(annotations,rx,ry)};
 }
 return{dataUrl,...extra};
}
async function commitCaptureSession(){
 const session=ui.captureSession;if(!session||session.busy)return;
 session.busy=true;
 try{
  const payload=capturePayload(session);
  ui.captureSession=null;
  await command('commitCapture',payload);
 }catch(error){
  if(ui.captureSession===session)session.busy=false;
  toast(error?.message||'Screenshot could not be saved.');
 }
}
// Save/Export from the overlay: commit the capture as a Library item without the clipboard write,
// then run the shared output action on that item. The overlay closes like after Enter.
async function captureOutput(action,options={}){
 const session=ui.captureSession;if(!session||session.busy)return false;
 session.busy=true;
 let reply;
 try{
  const payload=capturePayload(session);
  ui.captureSession=null;
  reply=await command('commitCapture',{...payload,copy:false});
 }catch(error){
  if(ui.captureSession===session)session.busy=false;
  toast(error?.message||'Screenshot could not be saved.');
  return false;
 }
 const id=reply?.result?.id;
 if(!id){if(ui.captureSession===null&&ui.view==='capture')ui.captureSession=session;session.busy=false;render();return false;}
 // The reply is a full state packet; make sure the new item is known before runOutput looks it up.
 if(!item(id)&&reply.items)applyState(reply);
 return runOutput(action,id,options);
}
function captureOutputMenu(){
 const session=ui.captureSession;if(!session||session.busy)return;
 const box=document.querySelector?.('[data-action="capture-output-menu"]')?.getBoundingClientRect?.();
 void openOutputMenu(null,{x:box?box.left:Math.max(8,(window.innerWidth||600)/2-110),y:box?Math.max(8,box.top-380):80,run:(action,_id,options)=>captureOutput(action,options)});
}
async function captureGoogleLens(){
 const session=ui.captureSession;if(!session||session.busy)return;
 session.busy=true;
 try{
  const payload=capturePayload(session);
  ui.captureSession=null;
  await command('googleLens',{dataUrl:payload.dataUrl});
 }catch(error){
  if(ui.captureSession===session)session.busy=false;
  toast(error?.message||'Google Lens search failed.');
 }
}
async function cancelCaptureSession(){
 ui.captureSession=null;
 await command('cancelCapture');
}
function render() { if(preserveLibraryDrag())return;const libraryFocus=libraryFocusIdentity();const scrollPositions=captureScrollPositions();queueLibraryImageSearch();const focused=document.activeElement;const detailID=focused?.dataset?.detailId;const selected=detailID?selectedIds():[];const reuseDetail=!!detailID&&ui.view==='library'&&ui.inspectorVisible&&!ui.preview&&!ui.modal&&state.windowVisible!==false&&selected.length===1&&selected[0]===detailID;const identity=focused?.dataset?.focus;const focusedId=focused?.id;const oldValue=isEditor(focused)?focused.value:null;const selection=(identity||focusedId)&&typeof focused.selectionStart==='number'?[focused.selectionStart,focused.selectionEnd]:null;const activeTheme=state.settings.theme||'soft';const draggingClass=document.body?.classList?.contains?.('dragging-out')?' dragging-out':'';document.body.className=`view-${ui.view} theme-${activeTheme}${draggingClass}`;root.className=`${activeTheme==='neutral'?'neutral':''} theme-${activeTheme} size-${state.settings.cardSize||'medium'}`;if(ui.view==='mini'){root.innerHTML=`<div class="shell mini-shell">${miniWorkspace()}</div>`;root.setAttribute('aria-busy','false');return;}const html=`<div class="shell ${ui.view==='shelves'?'shelf-shell':ui.view==='capture'?'capture-shell':'normal-shell'}">${topbar()}${ui.view==='capture'?captureWorkspace():ui.view==='settings'?settings():ui.view==='library'?library():shelves()}${ui.view==='library'?`<footer class="statusbar"><span>${esc(selectedLabel(selectedIds().length))}</span><div class="grow"></div><div class="key-legend"><span><kbd>Space</kbd> ${esc(t('Preview'))}</span><span><kbd>Enter</kbd> ${esc(t('Copy'))}</span><span>${keyHint('pin')} ${esc(t('Pin'))}</span><span>${keyHint('actions')} ${esc(t('Actions'))}</span></div></footer>`:''}</div>`;if(!renderShelfTree(html)&&!renderWithActiveInspector(html,focused,reuseDetail))root.innerHTML=html;if(ui.view==='capture'){drawCaptureCanvas();const canvasEl=document.getElementById('capture-canvas');if(canvasEl&&(!document.activeElement||document.activeElement===document.body||!document.getElementById('capture-workspace')?.contains(document.activeElement)))canvasEl.focus({preventScroll:true});}updateShelfSelection();root.setAttribute('aria-busy','false');renderOverlay();if(identity||focusedId){let next=focusedId?(detailID?root.querySelector('#'+focusedId):document.getElementById(focusedId)):root.querySelector(`[data-focus="${identity}"]`);if(detailID)next=null;else if(next&&oldValue!=null&&isEditor(next))next.value=oldValue;next?.focus({preventScroll:true});if(selection&&next?.setSelectionRange)try{next.setSelectionRange(...selection);}catch{}}restoreScrollPositions(scrollPositions);restoreLibraryFocus(libraryFocus);}
// Folded-name order of the native Library, by code point: the same fold as search, so ligatures and circled digits stay as typed.
const foldedCodes=value=>Array.from(fold(value),character=>character.codePointAt(0));
const compareFoldedOnly=(a,b)=>{const left=foldedCodes(a),right=foldedCodes(b);for(let at=0;at<Math.min(left.length,right.length);at++)if(left[at]!==right[at])return left[at]-right[at];return left.length-right.length;};
const compareFolded=(a,b)=>compareFoldedOnly(a,b)||(a<b?-1:a>b?1:0);
// Display order follows the native Library's folded-name/ID order while
// retaining parent/child groups. Never reorder the persisted folder array.
function sortedFolders(){
 const keys=new Map(state.folders.map(folder=>[folder.id,foldedCodes(folder.name)]));
 return [...state.folders].sort((a,b)=>{const left=keys.get(a.id),right=keys.get(b.id);for(let at=0;at<Math.min(left.length,right.length);at++)if(left[at]!==right[at])return left[at]-right[at];return left.length-right.length||(a.id<b.id?-1:a.id>b.id?1:0);});
}
function orderedFolders(){
 const sorted=sortedFolders();
 const known=new Set(sorted.map(folder=>folder.id)),children=new Map(),result=[],visited=new Set();
 for(const folder of sorted){const parent=folder.parentId!==folder.id&&known.has(folder.parentId)?folder.parentId:null;if(!children.has(parent))children.set(parent,[]);children.get(parent).push(folder);}
 const visit=folder=>{if(visited.has(folder.id))return;visited.add(folder.id);result.push(folder);for(const child of children.get(folder.id)||[])visit(child);};
 for(const folder of children.get(null)||[])visit(folder);for(const folder of sorted)visit(folder);return result;
}
function pickerFolders(remember=true){
 const folders=remember?orderedFolders():sortedFolders();if(!remember)return folders;
 const rank=new Map((state.settings.recentPinFolderIds||[]).filter(id=>folders.some(folder=>folder.id===id)).map((id,index)=>[id,index]));
 return folders.map((folder,index)=>({folder,index,rank:rank.get(folder.id)??Infinity})).sort((a,b)=>a.rank-b.rank||a.index-b.index).map(value=>value.folder);
}
function folderPath(id) { const names=[];const visited=new Set();while(id&&!visited.has(id)){visited.add(id);const folder=state.folders.find(value=>value.id===id);if(!folder)break;names.unshift(folder.name);id=folder.parentId;}return names.join(' / '); }
function folderSubtreeContains(rootId,targetId){const removed=new Set([rootId]);let changed=true;while(changed){changed=false;for(const folder of state.folders)if(removed.has(folder.parentId)&&!removed.has(folder.id)){removed.add(folder.id);changed=true;}}return removed.has(targetId);}
function dialog(titleText,body,footer='',className='') {return `<div class="modal-backdrop"><section class="dialog ${className}" role="dialog" aria-modal="true" aria-label="${attr(t(titleText))}"><header><h2 class="${className==='palette'?'palette-mode':''}">${className==='palette'?icon('actions'):''}${esc(t(titleText))}</h2><div class="grow"></div>${className==='palette'?`<button class="quiet palette-search-switch" data-action="search">${icon('search')}${esc(t('Search contents'))}</button>`:''}<button class="quiet" data-action="close-modal" aria-label="${attr(t('Close'))}">${icon('close')}</button></header><div class="dialog-body">${body}</div>${footer?`<footer>${footer}</footer>`:''}</section></div>`;}
let shortcutRecorderSerial=0;
function releaseShortcutRecording(modal){if(modal?.type==='record'&&modal.recordingToken)void command('endShortcutRecording',{token:modal.recordingToken});}
function openModal(value) {
 const previous=ui.modal,opener=previous?.returnFocus||document.activeElement;value.returnFocus=opener;value.returnFocusId=previous?.returnFocusId||opener?.id||'';ui.modal=value;
 if(value.type==='record'){
  value.recordingToken=Date.now()+':'+(++shortcutRecorderSerial)+':'+Math.random().toString(36).slice(2);value.recordingReady=false;
  try{renderOverlay();}catch(error){ui.modal=null;releaseShortcutRecording(previous);releaseShortcutRecording(value);throw error;}
  void command('beginShortcutRecording',{token:value.recordingToken}).then(result=>{
   if(ui.modal!==value){releaseShortcutRecording(value);return;}
   if(!result){closeModal();return;}value.recordingReady=true;
   try{renderOverlay();overlays.querySelector('.record-wait')?.focus();}catch(error){closeModal();toast(error.message);}
  });releaseShortcutRecording(previous);return;
 }
 releaseShortcutRecording(previous);renderOverlay();(overlays.querySelector('input,textarea,button.dialog-option')||overlays.querySelector('[data-action="confirm-modal"]')||overlays.querySelector('button:not([disabled])'))?.focus();
}
function closeModal(expected=ui.modal){if(ui.modal!==expected)return false;const previous=ui.modal,returnFocus=previous?.returnFocusId?document.getElementById(previous.returnFocusId):previous?.returnFocus;ui.modal=null;releaseShortcutRecording(previous);if(ui.view==='library'&&!ui.preview){reconcileLibraryFocus();render();focusLibraryResults();}else{renderOverlay();if(returnFocus&&returnFocus.isConnected!==false)returnFocus.focus({preventScroll:true});}return true;}
function currentModalOptions(){
 const modal=ui.modal;if(!modal)return[];
 if(modal.type==='actions')return actionCommands().filter(value=>matchesCommand(value,modal.query||''));
 if(modal.type==='folder-actions')return state.folders.some(folder=>folder.id===modal.folderId)?[
  {id:'rename-folder',name:t('Rename folder')},...(!state.folders.find(folder=>folder.id===modal.folderId).parentId?[{id:'new-subfolder',name:t('New subfolder')}]:[]),{id:'remove-folder',name:t('Remove folder')}
 ]:[];
 if(modal.type==='tag-actions')return state.items.some(value=>value.tags?.includes(modal.tag))?[
  {id:'rename-tag',name:t('Rename tag')},{id:'remove-global-tag',name:t('Remove tag')}
 ]:[];
 if(modal.type==='folder')return [...pickerFolders(modal.pinning!==false).map(folder=>({id:folder.id,name:folderPath(folder.id)})),...(modal.pinning===false?[]:[{id:'',name:t('Pin without folder')}])].filter(value=>fold(value.name).includes(fold(modal.query||'')));
 return[];
}
function matchesCommand(value,query){return fold(query).split(/\s+/).every(token=>fold(value.title+' '+t(value.title)+' '+(value.aliases||'')+' '+(value.detail||'')).includes(token));}
// Dialog buttons have no id, so a background state push (render() rebuilds the overlay) would drop keyboard
// focus to <body>. Remember which same-named button of the same dialog was focused and focus its replacement.
let overlayModal=null;
function dialogFocusKey(){const el=document.activeElement;if(!ui.modal||ui.modal!==overlayModal||!el||el.id||!el.dataset?.action||!overlays.contains?.(el))return null;const quote=value=>typeof CSS!=='undefined'&&CSS.escape?CSS.escape(String(value)):String(value).replace(/["\\]/g,'\\$&');const selector=['action','command','folder','tag'].map(key=>el.dataset[key]==null?'':`[data-${key}="${quote(el.dataset[key])}"]`).join('');try{return{selector,index:[...overlays.querySelectorAll(selector)].indexOf(el)};}catch{return null;}}
function renderOverlay(){if(ui.modal){const modal=ui.modal,keep=dialogFocusKey();let html='';if(modal.type==='actions'){const options=currentModalOptions();modal.index=Math.max(0,Math.min(modal.index||0,options.length-1));html=dialog('Actions',`<input class="palette-input" id="modal-query" placeholder="${attr(t('Search actions…'))}" value="${attr(modal.query||'')}" aria-label="Search actions"><div class="dialog-list">${options.length?options.map((value,index)=>`<button class="dialog-option ${modal.index===index?'selected':''}" data-action="execute-command" data-command="${value.id}" ${value.disabled?'disabled':''}><span class="option-icon">${icon(({search:'search',library:'library',copy:'copy',paste:'copy',preview:'image',pin:'pin',pinnedOnly:'pin',folder:'folder',name:'note',tag:'text',remove:'close',undo:'history',export:'copy',trash:'trash',open:'link',copyOCR:'text',markup:'note',crop:'image',edit:'note','new-note':'note','new-folder':'folder',settings:'settings','check-updates':'history',capture:'image',hide:'close',quit:'close'})[value.id]||'actions')}</span><span class="grow"><span class="title">${esc(t(value.title))}</span><small>${esc(t(value.detail?t(value.detail):''))}</small></span>${value.key?`<kbd>${esc(value.key)}</kbd>`:''}</button>`).join(''):`<p>${esc(t('No matching actions'))}</p>`}</div>`,`<span><kbd>↑ ↓</kbd> Browse</span><span><kbd>Enter</kbd> Run · <kbd>Esc</kbd> Close</span>`,'palette');}
else if(modal.type==='folder-actions'){const options=currentModalOptions();modal.index=Math.max(0,Math.min(modal.index||0,options.length-1));const folder=state.folders.find(folder=>folder.id===modal.folderId);html=dialog(folder?.name||'Folder actions',`<div class="dialog-list">${options.map((option,index)=>`<button class="dialog-option ${modal.index===index?'selected':''} ${option.id==='remove-folder'?'danger':''}" data-action="${option.id}" data-folder="${attr(modal.folderId)}">${esc(option.name)}</button>`).join('')}</div>`,button('close-modal','Cancel'));}
else if(modal.type==='tag-actions'){const options=currentModalOptions();modal.index=Math.max(0,Math.min(modal.index||0,options.length-1));html=dialog('# '+modal.tag,`<div class="dialog-list">${options.map((option,index)=>`<button class="dialog-option ${modal.index===index?'selected':''} ${option.id==='remove-global-tag'?'danger':''}" data-action="${option.id}" data-tag="${attr(modal.tag)}">${esc(option.name)}</button>`).join('')}</div>`,button('close-modal','Cancel'));}
else if(modal.type==='folder'){const options=currentModalOptions();modal.index=Math.max(0,Math.min(modal.index||0,options.length-1));html=dialog(modal.pinning===false?'Add to folder':'Pin to folder',`<p>${esc(selectedLabel(modal.ids.length))} · <kbd>Ctrl+N</kbd> ${esc(t('New folder'))}</p><input id="modal-query" placeholder="${attr(t('Search folders…'))}" value="${attr(modal.query||'')}" aria-label="Search folders"><div class="dialog-list">${options.map((folder,index)=>`<button class="dialog-option ${modal.index===index?'selected':''}" data-action="choose-folder" data-folder="${attr(folder.id)}"><span class="option-icon">${folder.id?'▱':'◆'}</span>${esc(folder.name)}</button>`).join('')}</div>`,button('new-folder-in-picker','New folder')+button('close-modal','Cancel')+button('confirm-modal',modal.pinning===false?'Add':'Pin','class="primary"'));}
else if(modal.type==='name'){const value=item(modal.ids[modal.index]);html=dialog('Name and pin',`<p>${modal.index+1} / ${modal.ids.length} · Enter saves and advances; Esc leaves the rest unchanged.</p>${value?.kind==='image'?`<img class="modal-image" src="${attr(thumbnail(value))}" alt="Selected image">`:`<div class="name-preview">${esc(value?.text||value?.url||'')}</div>`}<label class="dialog-label" for="name-input">${esc(t('Name'))}</label><input id="name-input" value="${attr(modal.name||'')}" autocomplete="off">`,button('close-modal','Cancel')+button('confirm-modal',modal.index<modal.ids.length-1?'Save and next':'Pin','class="primary"'));}
else if(modal.type==='tags'){const tags=[...new Set(state.items.flatMap(value=>value.tags||[]))].sort(compareFolded).filter(value=>fold(value).includes(fold(modal.query||'')));html=dialog('Add tags',`<p>${modal.ids.length} selected. Comma-separated names add tags without removing existing tags.</p><input id="tags-input" value="${attr(modal.value||'')}" placeholder="project, ideas" aria-label="Tags"><div class="dialog-list">${tags.map(tag=>`<button class="dialog-option" data-action="pick-tag" data-tag="${attr(tag)}"># ${esc(tag)}</button>`).join('')}</div>`,button('close-modal','Cancel')+button('confirm-modal','Apply','class="primary"'));}
else if(modal.type==='record'){html=dialog('Record shortcut',`<p>${esc(modal.global?'Use a modifier with a key. Esc cancels; Backspace turns this shortcut off.':'Press the shortcut for '+ACTION_TITLES[modal.action]+'. Esc cancels; Backspace turns it off.')}</p><div class="record-wait" tabindex="0" data-recording-ready="${!!modal.recordingReady}">${esc(modal.recordingReady?(modal.key||t('Press keys…')):t('Loading…'))}</div>`,button('close-modal','Cancel')+button('confirm-modal','Save','class="primary"'));}
else if(modal.type==='confirm'){html=dialog(modal.title,`<p>${esc(modal.message)}</p>`,button('close-modal','Cancel')+button('confirm-modal',modal.label||'Move to Trash','class="danger"'));}
else{html=dialog(modal.title||'New folder',`<p>${esc(modal.description||'')}</p><label class="dialog-label" for="simple-input">${esc(modal.label||'Name')}</label>${modal.multiline?`<textarea id="simple-input" rows="5">${esc(modal.value||'')}</textarea>`:`<input id="simple-input" value="${attr(modal.value||'')}" maxlength="${modal.type==='rename-tag'?64:500}" autocomplete="off">`}`,button('close-modal','Cancel')+button('confirm-modal','Save','class="primary"'));}overlays.innerHTML=html;overlayModal=modal;if(keep)try{overlays.querySelectorAll(keep.selector)[keep.index]?.focus({preventScroll:true});}catch{}return;}
if(ui.preview){renderPreview();return;}overlays.innerHTML='';}
function previewButton(action,name,label,extra=''){const key=effectiveShortcut(action),dispatch=action==='finishEditing'?'finish-text':action;return `<button class="icon-button quiet" data-action="${dispatch}" title="${attr(t(label)+(key?' · '+key.replaceAll('Arrow',''):''))}" aria-label="${attr(t(label))}" ${extra}>${icon(name)}</button>`;}
function fitImagePreview(){const image=document.getElementById('preview-media'),panel=document.getElementById('preview-dialog');if(!image||!panel)return;const fit=()=>{if(!image.naturalWidth||!image.naturalHeight||ui.editor||item(ui.preview)?.kind!=='image')return;const maxWidth=Math.min(1080,Math.max(80,(window.innerWidth||1600)*.76)),maxHeight=Math.min(720,Math.max(80,(window.innerHeight||900)*.76)),scale=Math.min(1,maxWidth/image.naturalWidth,maxHeight/image.naturalHeight);panel.dataset.compact=String(image.naturalWidth*scale<280);panel.style.width=Math.round(image.naturalWidth*scale)+'px';panel.style.height=Math.round(image.naturalHeight*scale)+'px';};if(image.complete)fit();else image.onload=fit;}
function youtubeVideoID(input){try{const url=new URL(input),host=url.hostname.toLowerCase();let id;if(host==='youtu.be')id=url.pathname.split('/')[1];else if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com'].includes(host))id=url.pathname==='/watch'?url.searchParams.get('v'):/^\/(?:shorts|live|embed)\//.test(url.pathname)?url.pathname.split('/')[2]:null;return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;}catch{return null;}}
function prepareLinkThumbnail(value){if(!youtubeVideoID(value.url))return;const image=document.getElementById('preview-link-media');if(!image)return;const crop=()=>{if(item(ui.preview)?.id!==value.id||image.dataset.letterboxRemoved||!image.naturalWidth)return;const width=image.naturalWidth,height=image.naturalHeight,target=Math.round(width*9/16),padding=Math.floor((height-target)/2);if(width<160||Math.abs(width/height-4/3)>=.03||padding<=2)return;try{const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const context=canvas.getContext('2d',{willReadFrequently:true});context.drawImage(image,0,0);const pixels=context.getImageData(0,0,width,height).data;const black=(x,y)=>{const index=(y*width+x)*4;return pixels[index]<20&&pixels[index+1]<20&&pixels[index+2]<20&&pixels[index+3]>245;};for(let y=0;y<padding-2;y++)for(let x=0;x<width;x+=Math.max(1,Math.floor(width/128)))if(!black(x,y)||!black(x,height-1-y))return;let content=false;for(let x=0;x<width;x+=Math.max(1,Math.floor(width/128)))if(!black(x,Math.floor(height/2))){content=true;break;}if(!content)return;const output=document.createElement('canvas');output.width=width;output.height=target;output.getContext('2d').drawImage(canvas,0,padding,width,target,0,0,width,target);image.onload=null;image.dataset.letterboxRemoved='true';image.src=output.toDataURL('image/png');}catch{/* A thumbnail that cannot be verified keeps its original content. */}};if(image.complete)crop();else image.onload=crop;}
function fitTextPreview(value){const panel=document.getElementById('preview-dialog');if(!panel)return;const width=Math.min(680,(window.innerWidth||1600)*.8),lines=Math.min(18,Math.max(4,String(value.text||'').slice(0,10000).split('\n').length)),height=Math.min((window.innerHeight||900)*.72,Math.max(260,lines*24+100));panel.style.width=Math.round(width)+'px';panel.style.height=Math.round(height)+'px';}
function fitVideoPreview(value){const panel=document.getElementById('preview-dialog');if(!panel||!recording(value))return;const player=document.getElementById('preview-video'),width=Number(value.width)||player?.videoWidth||720,height=Number(value.height)||player?.videoHeight||450,extra=ui.videoTrim?144:0,maxWidth=Math.max(240,Math.min(720,(window.innerWidth||1600)*.88)),maxHeight=Math.max(240,Math.min(520+extra,(window.innerHeight||900)*.86)),scale=Math.min(maxWidth/width,Math.max(100,maxHeight-extra)/height);panel.style.width=Math.round(width*scale)+'px';panel.style.height=Math.round(height*scale+extra)+'px';}
function videoTrimControls(){const trim=ui.videoTrim;if(!trim)return '';const start=trim.startMs/trim.durationMs*100,end=trim.endMs/trim.durationMs*100,disabled=trim.busy||trim.canceling?'disabled':'';return `<div class="video-trim-controls" aria-label="${attr(t('Trim video'))}"><div class="video-trim-timeline" style="--trim-start:${start}%;--trim-end:${end}%"><div class="video-trim-track"></div><input id="trim-start-range" class="trim-range trim-start" type="range" min="0" max="${trim.durationMs}" step="10" value="${trim.startMs}" data-video-trim="startMs" aria-label="${attr(t('Start time'))}" ${disabled}><input id="trim-end-range" class="trim-range trim-end" type="range" min="0" max="${trim.durationMs}" step="10" value="${trim.endMs}" data-video-trim="endMs" aria-label="${attr(t('End time'))}" ${disabled}></div><div class="video-trim-times"><label>${esc(t('Start time'))}<input id="trim-start" type="number" min="0" max="${(trim.durationMs/1000).toFixed(3)}" step=".01" value="${(trim.startMs/1000).toFixed(2)}" data-video-trim="startMs" data-seconds="true" ${disabled}></label><span>→</span><label>${esc(t('End time'))}<input id="trim-end" type="number" min="0" max="${(trim.durationMs/1000).toFixed(3)}" step=".01" value="${(trim.endMs/1000).toFixed(2)}" data-video-trim="endMs" data-seconds="true" ${disabled}></label><span class="grow"></span><output id="trim-duration">${mediaTime(trim.endMs-trim.startMs)}</output></div><div class="video-trim-hint" role="status">${esc(trim.error||t(trim.busy?'Saving trimmed video…':'Enter saves · Esc cancels'))}</div></div>`;}
function prepareVideoPreview(value,retained){const replacement=document.getElementById('preview-video');let player=replacement;if(retained?.dataset?.videoId===value.id&&retained.dataset.sourceFingerprint===(value.sourceFingerprint||'')){const playing=!retained.paused;replacement?.replaceWith?.(retained);player=retained;if(playing)player.play?.()?.catch?.(()=>{});}if(!player)return;const fit=()=>{if(ui.preview===value.id)fitVideoPreview(item(value.id)||value);};if(!player.dataset.bound){player.dataset.bound='true';player.addEventListener?.('loadedmetadata',fit);player.addEventListener?.('play',()=>{const trim=ui.videoTrim;if(trim?.id===value.id&&(player.currentTime*1000<trim.startMs||player.currentTime*1000>=trim.endMs))player.currentTime=trim.startMs/1000;});player.addEventListener?.('timeupdate',()=>{const trim=ui.videoTrim;if(trim?.id===value.id&&player.currentTime*1000>=trim.endMs){player.pause();player.currentTime=trim.startMs/1000;}});}fit();}
// Native background indexing/clipboard packets can arrive between selecting a
// number field and typing its replacement. Replacing that input loses the
// selection (number inputs expose no setSelectionRange), turning e.g. 4 into
// 46.00 and silently clamping the wrong trim interval. Keep the active controls
// and player mounted for the same source generation; update only their status.
function preserveVideoTrimEditor(value,values,index){
 const trim=ui.videoTrim,controls=document.querySelector('.video-trim-controls'),player=document.getElementById('preview-video');
 if(!trim||trim.id!==value.id||trim.sourceFingerprint!==(value.sourceFingerprint||'')||controls?.trimState!==trim||player?.dataset.videoId!==value.id||player.dataset.sourceFingerprint!==(value.sourceFingerprint||''))return false;
 const position=overlays.querySelector('.preview-navigation .position');if(position)position.textContent=(Math.max(0,index)+1)+' / '+values.length;
 const pin=overlays.querySelector('[data-action="pin"]');if(pin){pin.setAttribute('aria-pressed',String(!!value.pinned));pin.setAttribute('aria-label',t(value.pinned?'Unpin':'Pin'));}
 for(const [action,disabled]of [['previous',index<=0],['next',index>=values.length-1],['video-trim-cancel',trim.canceling],['video-trim-save',trim.busy||trim.canceling]]){const button=overlays.querySelector('[data-action="'+action+'"]');if(button)button.disabled=!!disabled;}
 const save=overlays.querySelector('[data-action="video-trim-save"]');if(save)save.textContent=t(trim.busy?'Saving…':'Save');
 for(const input of controls.querySelectorAll('input'))input.disabled=!!(trim.busy||trim.canceling);
 const hint=controls.querySelector('.video-trim-hint');if(hint)hint.textContent=trim.error||t(trim.busy?'Saving trimmed video…':'Enter saves · Esc cancels');
 fitVideoPreview(value);return true;
}
function beginVideoTrim(){const value=item(ui.preview);if(!recordingURL(value))return;const player=document.getElementById('preview-video'),durationMs=Math.round(Number(value.durationMs)||Number(player?.duration)*1000);if(!(durationMs>=100)){toast(t('Wait for the video to load.'));return;}player?.pause?.();ui.videoTrim={id:value.id,durationMs,startMs:0,endMs:durationMs,sourceFingerprint:value.sourceFingerprint||'',busy:false,canceling:false,error:''};renderOverlay();setTimeout(()=>document.getElementById('trim-start-range')?.focus(),0);}
function updateVideoTrim(target){const trim=ui.videoTrim;if(!trim||trim.busy||trim.canceling)return;const key=target.dataset.videoTrim,value=Number(target.value)*(target.dataset.seconds?1000:1);if(!Number.isFinite(value)||!['startMs','endMs'].includes(key))return;trim[key]=Math.round(key==='startMs'?Math.max(0,Math.min(trim.endMs-100,value)):Math.min(trim.durationMs,Math.max(trim.startMs+100,value)));trim.error='';for(const side of ['startMs','endMs']){const range=document.getElementById(side==='startMs'?'trim-start-range':'trim-end-range'),number=document.getElementById(side==='startMs'?'trim-start':'trim-end');if(range)range.value=trim[side];if(number&&number!==target)number.value=(trim[side]/1000).toFixed(2);}const timeline=document.querySelector('.video-trim-timeline');timeline?.style?.setProperty?.('--trim-start',trim.startMs/trim.durationMs*100+'%');timeline?.style?.setProperty?.('--trim-end',trim.endMs/trim.durationMs*100+'%');const duration=document.getElementById('trim-duration');if(duration)duration.textContent=mediaTime(trim.endMs-trim.startMs);const player=document.getElementById('preview-video');if(player){player.pause?.();if(Number.isFinite(player.duration))player.currentTime=trim[key]/1000;}}
async function cancelVideoTrim(){const trim=ui.videoTrim;if(!trim)return true;if(trim.canceling)return false;trim.canceling=true;const result=await command('cancelTrim',{id:trim.id});if(!result){trim.canceling=false;trim.error=t('The trim could not be canceled. Try again.');renderOverlay();return false;}if(ui.videoTrim===trim)ui.videoTrim=null;renderOverlay();return true;}
async function saveVideoTrim(){const trim=ui.videoTrim;if(!trim||trim.busy||trim.canceling)return false;trim.busy=true;trim.error='';renderOverlay();const result=await command('trimRecording',{id:trim.id,startMs:trim.startMs,endMs:trim.endMs,sourceFingerprint:trim.sourceFingerprint});if(ui.videoTrim!==trim||trim.canceling)return false;trim.busy=false;if(!result){trim.error=t('The video could not be saved. Keep this range and try again.');renderOverlay();return false;}ui.videoTrim=null;renderOverlay();return true;}

// Background index/OCR packets must not replace the canvas between pointerdown
// and pointerup: a new canvas briefly has a different layout and loses capture.
function renderEmptyPreview(){const undo=ui.view==='library'?'undoTrash':'undo',label=ui.view==='library'?'Undo Move to Trash':'Undo take down',available=ui.view==='library'?state.canUndoTrash:state.canUndo;overlays.innerHTML=`<div class="modal-backdrop"><section class="dialog preview-dialog empty-preview" id="preview-dialog" role="dialog" aria-modal="true" aria-label="${attr(t('No items yet'))}"><div class="preview-toolbar browsing-toolbar" role="toolbar" aria-label="${attr(t('Preview controls'))}"><div class="grow"></div><div class="preview-navigation">${button(undo,label,available?'':'disabled')}${previewButton('close-preview','close','Close')}</div></div><div class="preview-body empty"><strong>${esc(t('No items yet'))}</strong><span>${esc(t(label))} ${keyHint(undo)}</span></div></section></div>`;}
function renderPreview(){const value=item(ui.preview);if(!value||value.trashedAt||ui.view==='shelves'&&value.hiddenFromShelf){renderEmptyPreview();return;}const editor=ui.editor,video=recording(value),retained=video?document.getElementById('preview-video'):null,retainedEditor=editor?document.getElementById('markup-canvas')?.closest('.image-document'):null;if(pointer&&editor?.id===value.id&&document.getElementById('markup-canvas'))return;const values=ui.view==='library'?libraryItems():rowItems(value.kind),index=values.findIndex(entry=>entry.id===value.id),position=Math.max(0,index)+1;if(preserveTextPreviewEditor(value,values,index)||preserveVideoTrimEditor(value,values,index))return;let tools=ui.videoTrim?`${button('video-trim-cancel','Cancel',ui.videoTrim.canceling?'disabled':'')}${button('video-trim-save',ui.videoTrim.busy?'Saving…':'Save','class="primary" '+(ui.videoTrim.busy||ui.videoTrim.canceling?'disabled':''))}<span class="divider"></span>`:'';if(editor){tools=`${[['select','select','Select annotation'],['pen','edit','Pen'],['marker','marker','Marker'],['rectangle','rectangle','Rectangle'],['ellipse','ellipse','Ellipse'],['arrow','arrow','Arrow'],['line','line','Line'],['text','text','Text annotation'],['number','number','Number stamp'],['blur','blur','Blur'],['pixelate','pixelate','Pixelate'],['crop','crop','Crop image']].map(([tool,symbol,label])=>iconButton('image-tool',symbol,label,`data-tool="${tool}" aria-pressed="${editor.tool===tool}"`)).join('')}<span class="divider"></span>${markupStyleControls(editor)}${iconButton('image-undo','undo','Undo',!editor.doc.history.length?'disabled':'')}${iconButton('image-redo','redo','Redo',!editor.doc.redo.length?'disabled':'')}${button(editor.tool==='crop'?'reset-crop':'clear-annotations',editor.tool==='crop'?'Reset crop':'Clear annotations','class="quiet"')}${button('save-image',editor.tool==='crop'?'Apply crop':'Done','class="primary"')}<span class="divider"></span>`;}
let body='';if(video)body=`<div class="video-stage"><video id="preview-video" data-video-id="${attr(value.id)}" data-source-fingerprint="${attr(value.sourceFingerprint||'')}" crossorigin="anonymous" src="${attr(recordingURL(value))}" poster="${attr(thumbnail(value))}" controls preload="metadata" playsinline aria-label="${attr(title(value))}"></video></div>`;else if(value.kind==='image')body=`<div class="image-stage ${ui.zoom>1?'zoomed':''}"><div class="image-document ${editor?'markup-document':''}" style="transform:translate(${ui.pan.x}px,${ui.pan.y}px) scale(${ui.zoom})">${editor?`<img id="markup-base" alt="" aria-hidden="true" draggable="false"><canvas id="markup-canvas" width="${editor.base.naturalWidth||300}" height="${editor.base.naturalHeight||150}" tabindex="0" aria-label="${attr(t('Image markup canvas'))}"></canvas>`:`<img id="preview-media" src="${attr(previewMedia(value))}" alt="${attr(title(value))}" draggable="false">`}</div></div>`;else if(value.kind==='text')body=ui.editingText?`<textarea id="text-editor" data-preview-id="${attr(value.id)}" class="text-editor" aria-label="${attr(t('Edit text'))}">${esc(ui.textDraft)}</textarea>`:`<pre class="preview-text" data-action="edit" tabindex="0">${esc(value.text)}</pre>`;else body=`<article class="link-preview">${thumbnail(value)?`<img id="preview-link-media" crossorigin="anonymous" src="${attr(thumbnail(value))}" alt="${attr(t('Link thumbnail'))}">`:''}<h2>${esc(title(value))}</h2><p>${esc(value.author||hostname(value.url))}</p><p>${esc(value.url)}</p>${button('open','Open in browser')} ${keyHint('open')}</article>`;
overlays.innerHTML=`<div class="modal-backdrop"><section class="dialog preview-dialog ${video?'video-preview':value.kind==='link'?'link-preview-window':value.kind+'-preview'} ${editor?'editing-preview':''} ${ui.videoTrim?'trim-preview':''}" id="preview-dialog" role="dialog" aria-modal="true" aria-label="${attr(title(value))}"><div class="preview-toolbar ${editor?'editing-toolbar':'browsing-toolbar'}" role="toolbar" aria-label="${attr(t('Preview controls'))}"><div class="preview-tools">${tools}</div><div class="grow"></div><div class="preview-navigation">${previewButton('previous','left','Previous item',index<=0?'disabled':'')}<span class="position" role="status">${position} / ${values.length}</span>${previewButton('next','right','Next item',index>=values.length-1?'disabled':'')}${value.kind==='image'&&!video?`${previewButton('zoom-out','zoomOut','Zoom out')}<button class="quiet zoom-badge" id="preview-zoom-badge" data-action="reset-zoom" title="${attr(t('Reset zoom'))}">${Math.round(ui.zoom*100)}%</button>${previewButton('zoom-in','zoomIn','Zoom in')}`:''}${previewButton('copy','copy','Copy')}${previewButton('pin','pin',value.pinned?'Unpin':'Pin',`aria-pressed="${value.pinned}"`)}${value.kind==='image'&&!editor?previewButton('markup',video?'crop':'edit',video?'Trim video':'Image markup')+(video?'':previewButton('crop','crop','Crop image')):''}${value.kind==='text'?previewButton(ui.editingText?'finishEditing':'edit',ui.editingText?'check':'edit',ui.editingText?'Done':'Edit text'):''}${value.kind==='image'&&!video&&!editor?previewButton('output-extract-text','text','Extract text')+previewButton('output-menu','export','Export'):''}${previewButton('actions','actions','Actions')}${previewButton('close-preview','close','Close')}</div></div><div class="preview-body">${body}</div>${ui.videoTrim?videoTrimControls():''}${editor?`<div class="preview-edit-status" role="status">${esc(t(editor.tool==='crop'?'Drag to crop · Enter applies · Esc cancels':'Space + drag to pan · Ctrl+Z undo · Ctrl+S save'))}</div>`:''}</section></div>`;
if(video){const controls=document.querySelector('.video-trim-controls');if(controls)controls.trimState=ui.videoTrim;prepareVideoPreview(value,retained);}else if(editor){mountEditorDocument(editor,retainedEditor);drawEditor();}else if(value.kind==='image')requestAnimationFrame(fitImagePreview);else if(value.kind==='text')requestAnimationFrame(()=>fitTextPreview(value));else requestAnimationFrame(()=>prepareLinkThumbnail(value));}
function actionShortcut(action,context){
 if(Object.hasOwn(MARKUP_TOOLS,action)||['markup','crop'].includes(action)){
  if(context==='imageMarkup')return effectiveShortcut(action,context);
  const preview=context==='imagePreview'?[]:[effectiveShortcut('preview',ui.view==='library'?'library':'shelves')];
  if(Object.hasOwn(MARKUP_TOOLS,action))preview.push(effectiveShortcut('markup','imagePreview'),effectiveShortcut(action,'imageMarkup'));
  else preview.push(effectiveShortcut(action,'imagePreview'));
  return preview.every(Boolean)?preview.join(' → '):'';
 }
 return effectiveShortcut(action,context);
}
function actionCommands(){
 const ids=ui.modal?.contextIds||selectedIds(),focused=ui.modal?.contextFocus||ui.preview||ui.focus,value=item(ids.includes(focused)?focused:ids[0]),single=ids.length===1,deleted=ids.some(id=>item(id)?.trashedAt),context=ui.modal?.contextSurface||shortcutContext(),library=ui.view==='library';
 const hasSelection=ids.length>0,image=single&&value?.kind==='image'&&!value.trashedAt,video=single&&recording(value)&&!value.trashedAt,text=single&&value?.kind==='text'&&!value.trashedAt,link=single&&value?.kind==='link'&&!value.trashedAt;
 const selectedActions=new Set(['copy','paste','preview','pin','folder','name','tag','remove','export','trash']);
 const leading=['search','library','copy','paste','preview','pin','folder','name','tag','crop','marker','markup','edit','copyOCR','pinnedOnly'];
 const keyboard=[...leading,...Object.keys(DEFAULT_KEYS).filter(id=>!['actions','newNote','newFolder','saveImageFile','saveImageFileAs'].includes(id)&&!leading.includes(id))];
 const commands=keyboard.map(id=>{
  let reason='';
  if(selectedActions.has(id)&&!hasSelection)reason='Select an item first.';
  else if(deleted&&['paste','preview','pin','folder','name','tag','remove','trash','markup','crop','copyOCR','edit','outputMenu'].includes(id))reason='Restore this item first.';
  else if(['crop',...Object.keys(MARKUP_TOOLS),'copyOCR','outputMenu'].includes(id)&&(!image||video))reason='Select a still image first.';
  else if(id==='markup'&&!image)reason='Select an image first.';
  else if(id==='edit'&&!text)reason='Select a text item first.';
  else if(id==='open'&&!link)reason='Select a link first.';
  else if(id==='finishEditing'&&!ui.editingText)reason='Start editing text first.';
  else if(!['search','library','edit','markup','crop',...Object.keys(MARKUP_TOOLS)].includes(id)&&!shortcutAllowed(id,context))reason='Available '+(['librarySearch','allTypes','images','texts','links','focusNextPane','focusPreviousPane','newNote','newFolder','undoTrash'].includes(id)?'in Library':'on the shelves');
  else if((id==='undo'&&!state.canUndo)||(id==='undoTrash'&&!state.canUndoTrash))reason='Nothing to undo.';
  if(id==='search'&&library)return{id,title:'Search contents',key:effectiveShortcut('librarySearch',context),detail:'Search this Library view',aliases:'ara arama içerik kütüphane',disabled:false};
  const allPinned=hasSelection&&ids.every(id=>item(id)?.pinned);
  return{id,title:id==='remove'&&library?'Move to Trash':id==='pin'&&allPinned?'Unpin':id==='markup'&&video?'Trim video':ACTION_TITLES[id],key:actionShortcut(id,context),detail:reason||(selectedActions.has(id)?ids.length+' selected':(['previous','next','up','down','first','last','previousPage','nextPage'].includes(id)?'Browse selected items':'')),aliases:t(ACTION_TITLES[id])+' '+id,disabled:!!reason};
 });
 const menu=(id,title,reason='',extra={})=>({id,title,detail:reason,disabled:!!reason,...extra});
 const libraryReason=library?'':'Open Library first.';
 commands.push(
  ...[['output-save','Save image to file','saveImageFile'],['output-saveAs','Save image as…','saveImageFileAs'],['output-copyLocation','Copy location'],['output-reveal','Open containing folder'],['output-print','Print'],['output-share','Share'],['output-extractText','Extract text'],['output-scanCode','Scan barcode or QR code']].map(([id,title,key])=>menu(id,title,deleted?'Restore this item first.':!(image&&!video)?'Select a still image first.':outputUnavailable(id),key?{key:effectiveShortcut(key,context)}:{})),
  menu('new-note','New note','',{key:effectiveShortcut('newNote',context)}),menu('new-folder','New folder','',{key:effectiveShortcut('newFolder',context)}),menu('import','Import'),menu('capture','Screenshot'),
  ...[['saved','My library'],['recent','Recent copies'],['pinned','Pinned'],['unorganized','Unorganized'],['trash','Trash']].map(([scope,title])=>menu('scope-'+scope,title)),
  menu('retain','Keep in Library',!hasSelection?'Select an item first.':deleted?'Restore this item first.':''),
  menu('restore','Restore',hasSelection&&deleted?'':'Select an item in Trash first.'),menu('delete','Delete permanently',hasSelection&&deleted?'':'Select an item in Trash first.'),
  menu('edit-details','Edit item details',!single?'Select one item first.':deleted?'Restore this item first.':''),
  ...[['grid','Grid view'],['list','List view'],['toggle-sidebar','Toggle sidebar'],['toggle-inspector','Toggle inspector'],['toggle-filters','Filters']].map(([id,title])=>menu(id,title,libraryReason)),
  menu('clear-filters','Clear filters',libraryReason||(libraryHasFilters()?'':'No filters to clear')),
  ...[['newest','Newest first'],['oldest','Oldest first'],['title','Title A–Z'],['titleDescending','Title Z–A'],['copied','Recently copied'],['relevance','Most relevant']].map(([sort,title])=>menu('sort-'+sort,title,libraryReason)),
  ...[[0,'Any date'],[7,'Last 7 days'],[30,'Last 30 days']].map(([days,title])=>menu('days-'+days,title,libraryReason)),
  menu('refresh-link','Refresh link metadata',link?'':'Select a link first.'),menu('open-item-file','Open file',image?'':'Select an image first.'),menu('reveal-item-file','Show in folder',image?'':'Select an image first.'),
  menu('reset-zoom','Reset zoom',image&&!video?'':'Select a still image first.'),
  menu('image-undo','Undo image markup',ui.editor?.doc.history.length?'':'Nothing to undo.'),menu('image-redo','Redo image markup',ui.editor?.doc.redo.length?'':'Nothing to redo.'),
  menu('delete-annotation','Delete annotation',ui.editor?.doc.selected!=null?'':'Select an annotation first.'),menu('clear-annotations','Clear annotations',ui.editor?.doc.annotations.length?'':'No annotations to clear.'),
  menu('image-save','Save image markup',ui.editor?'':'Start image markup first.'),menu('image-finish','Done editing image',ui.editor?'':'Start image markup first.'),menu('annotation-style','Annotation style',image&&!video?'':'Select a still image first.'),
  ...[['general','General'],['history','History'],['sources','Sources'],['shortcuts','Keyboard shortcuts'],['updates','Updates'],['about','About']].map(([section,title])=>menu('settings-'+section,'Settings · '+title)),
  menu('clear-history','Clear unsaved copies…'),menu('settings','Settings'),menu('check-updates','Check for updates',state.update?.supported===false?'Updates come from the Linux build.':''),menu('install-update','Update and reopen',state.update?.supported===false?'Updates come from the Linux build.':state.update?.canInstall||['available','ready'].includes(state.update?.status)?'':'No update available.'),menu('hide','Hide'),menu('quit','Quit RavenBoard')
 );
 for(const folder of sortedFolders()){commands.push(menu('folder.rename.'+folder.id,t('Rename folder')+' · '+folderPath(folder.id)));if(!folder.parentId)commands.push(menu('folder.new.'+folder.id,t('New subfolder')+' · '+folderPath(folder.id)));commands.push(menu('folder.delete.'+folder.id,t('Remove folder')+' · '+folderPath(folder.id)));commands.push(menu('folder.open.'+folder.id,'Open folder · '+folderPath(folder.id)));commands.push(menu('folder.assign.'+folder.id,'Add to folder · '+folderPath(folder.id),hasSelection&&!deleted?'':'Select an item first.'));if(ids.some(id=>item(id)?.folderIds?.includes(folder.id)))commands.push(menu('folder.remove.'+folder.id,'Remove from folder · '+folderPath(folder.id),deleted?'Restore this item first.':''));}
 for(const tag of [...new Set(state.items.flatMap(value=>value.tags||[]))].sort(compareFolded)){commands.push(menu('tag.open.'+encodeURIComponent(tag),'Open tag · '+tag));commands.push(menu('tag.rename.'+encodeURIComponent(tag),t('Rename tag')+' · '+tag));commands.push(menu('tag.delete.'+encodeURIComponent(tag),t('Remove tag')+' · '+tag));}
 return commands;
}
function select(value,extend=false,toggle=false){if(!value)return;const values=ui.view==='library'?libraryItems():rowItems(value.kind);ui.active=value.kind;const index=values.findIndex(entry=>entry.id===value.id);if(extend&&ui.anchor&&values.some(entry=>entry.id===ui.anchor)){const anchor=values.findIndex(entry=>entry.id===ui.anchor);ui.selected=new Set(values.slice(Math.min(anchor,index),Math.max(anchor,index)+1).map(entry=>entry.id));}else if(toggle){ui.selected.has(value.id)?ui.selected.delete(value.id):ui.selected.add(value.id);ui.anchor=value.id;}else{ui.selected=new Set([value.id]);ui.anchor=value.id;}ui.focus=value.id;if(ui.view!=='library')ui.pages[value.kind]=Math.floor(Math.max(0,index)/shelfPageSize());}
function revealFocused(){requestAnimationFrame(()=>root.querySelector(`[data-item-id="${ui.focus}"]`)?.scrollIntoView({block:'nearest',inline:'nearest'}));}
async function move(delta,{extend=false,boundary=false,page=false,vertical=false}={}){if(ui.videoTrim&&!await cancelVideoTrim())return;if(ui.editingText&&!await finishText())return;if(ui.editor){if(!await saveImage(false))return;ui.editor=null;}let values=currentItems();if(ui.preview){const value=item(ui.preview);if(value)ui.active=value.kind;values=ui.view==='library'?libraryItems():rowItems(ui.active);}
if(vertical&&!extend&&ui.view!=='library'){const kinds=visibleKinds();let index=kinds.indexOf(ui.active)+delta;const current=values.findIndex(value=>value.id===(ui.preview||ui.focus));while(index>=0&&index<kinds.length){const next=rowItems(kinds[index]);if(next.length){ui.active=kinds[index];const value=next[Math.max(0,Math.min(current,next.length-1))];select(value);if(ui.preview)ui.preview=value.id;ui.zoom=1;ui.pan={x:0,y:0};render();revealFocused();return;}index+=delta;}return;}
if(!values.length)return;let index=values.findIndex(value=>value.id===(ui.preview||ui.focus));const unfocused=index<0;if(unfocused)index=0;const nodes=ui.view==='library'&&!ui.list?[...document.querySelectorAll('.library-grid > .card')]:[];const columns=ui.preview&&ui.view!=='library'?1:nodes.length?Math.max(1,nodes.filter(node=>node.offsetTop===nodes[0].offsetTop).length):1;const verticalEdge=vertical&&ui.view==='library'&&(delta<0?index<columns:Math.floor(index/columns)===Math.floor((values.length-1)/columns));const next=unfocused&&!boundary&&!page?0:verticalEdge?index:boundary?(delta<0?0:values.length-1):Math.max(0,Math.min(values.length-1,index+delta*(page?(ui.view==='library'?9:shelfPageSize()):vertical?columns:1)));select(values[next],extend);if(ui.preview)ui.preview=values[next].id;ui.zoom=1;ui.pan={x:0,y:0};render();revealFocused();focusLibraryResults();}
function beginTextPreviewEditing(value){
 if(value?.kind!=='text'||ui.editingText&&ui.preview===value.id)return;
 clearTimeout(textPreviewTimer);textPreviewDraft={id:value.id,savedText:value.text||'',revision:0,error:false};
 ui.textDraft=value.text||'';ui.editingText=true;renderOverlay();setTimeout(()=>document.getElementById('text-editor')?.focus(),0);
}
function queueTextPreviewDraft(text){
 if(!ui.editingText||item(ui.preview)?.kind!=='text')return;
 if(textPreviewDraft?.id!==ui.preview)textPreviewDraft={id:ui.preview,savedText:item(ui.preview)?.text||'',revision:0,error:false};
 ui.textDraft=text;textPreviewDraft.revision++;textPreviewDraft.error=false;clearTimeout(textPreviewTimer);
 textPreviewTimer=setTimeout(()=>void flushTextPreviewDraft(),300);
}
async function flushTextPreviewDraft(){
 clearTimeout(textPreviewTimer);
 if(textPreviewSaving)return textPreviewSaving;
 if(!ui.editingText)return true;
 if(textPreviewDraft?.id!==ui.preview)textPreviewDraft={id:ui.preview,savedText:item(ui.preview)?.text||'',revision:0,error:false};
 const draft=textPreviewDraft;
 // One in-flight write and one coalesced latest value, regardless of typing rate.
 // A failure leaves the exact draft open for Done or the next input to retry.
 const operation=Promise.resolve().then(async()=>{
  while(ui.editingText&&ui.preview===draft.id&&textPreviewDraft===draft&&ui.textDraft!==draft.savedText){
   const text=ui.textDraft,result=await command('editText',{id:draft.id,text});
   if(!result){draft.error=true;return false;}draft.savedText=text;draft.error=false;
  }
  return true;
 });
 textPreviewSaving=operation;
 try{return await operation;}finally{if(textPreviewSaving===operation)textPreviewSaving=null;}
}
function preserveTextPreviewEditor(value,values,index){
 const editor=document.getElementById('text-editor');
 if(!ui.editingText||value.kind!=='text'||editor?.dataset.previewId!==value.id)return false;
 const position=overlays.querySelector('.preview-navigation .position');if(position)position.textContent=(Math.max(0,index)+1)+' / '+values.length;
 const pin=overlays.querySelector('[data-action="pin"]');if(pin){pin.setAttribute('aria-pressed',String(!!value.pinned));pin.setAttribute('aria-label',t(value.pinned?'Unpin':'Pin'));}
 for(const [action,disabled]of [['previous',index<=0],['next',index>=values.length-1]]){const button=overlays.querySelector('[data-action="'+action+'"]');if(button)button.disabled=disabled;}
 return true;
}
async function finishText(){if(!ui.editingText)return true;if(!await flushTextPreviewDraft())return false;ui.editingText=false;textPreviewDraft=null;if(finishPendingNativeState())return false;renderOverlay();return true;}
async function flushPreview(){if(ui.videoTrim&&!await cancelVideoTrim())return false;if(!await flushInspectorDrafts())return false;if(!await finishText())return false;if(ui.editor&&!await saveImage(false))return false;return true;}
async function openPreview(id){if(!await flushPreview())return;const value=item(id||ui.focus);if(!value||value.trashedAt)return;ui.preview=value.id;ui.active=value.kind;ui.editingText=false;ui.editor=null;ui.zoom=1;ui.pan={x:0,y:0};renderOverlay();}
async function closePreview(){if(!await flushPreview())return;ui.preview=null;ui.editor=null;ui.editingText=false;render();focusLibraryResults();}
async function copySelection(keepOpen=false,paste=false,capturedIds=null){if(!await flushPreview())return;const ids=capturedIds||selectedIds();if(!ids.length){toast(t('Select an item first'));return;}const result=await command(paste?'paste':'copy',{ids,keepOpen});if(!result)return;if(keepOpen)toast(ids.length>1?t('%d items copied').replace('%d',String(ids.length)):t('Copied'));}
const libraryTrashFocus=[];
async function trashLibrarySelection(ids=selectedIds()){
 const expectedModal=ui.modal;
 if(ui.view!=='library'||!await flushPreview())return false;
 const values=libraryItems(),live=ids.filter(id=>item(id)&&!item(id).trashedAt);if(!live.length)return false;
 const at=Math.max(0,values.findIndex(value=>value.id===(ui.preview||ui.focus))),entry={ids:[...live],focus:ui.preview||ui.focus,preview:!!ui.preview},result=await command('trashUndoably',{ids:live});
 if(!result)return false;const removed=result.result?.ids||[];if(!removed.length)return false;libraryTrashFocus.push(entry);if(libraryTrashFocus.length>80)libraryTrashFocus.shift();if(ui.modal!==expectedModal)return true;
 const remaining=libraryItems(),survivors=new Set(remaining.map(value=>value.id)),neighbor=values.slice(at).find(value=>survivors.has(value.id))||values.slice(0,at).reverse().find(value=>survivors.has(value.id)),next=remaining.find(value=>value.id===neighbor?.id)||remaining[0];ui.selected=new Set(next?[next.id]:[]);ui.focus=next?.id||null;ui.anchor=ui.focus;ui.editor=null;ui.editingText=false;ui.preview=entry.preview?next?.id||entry.focus:null;ui.zoom=1;ui.pan={x:0,y:0};render();focusLibraryResults();return true;
}
async function undoLibraryTrash(){
 if(ui.view!=='library'||!await flushPreview())return;const result=await command('undoTrash');if(!result)return;const restored=result.result?.ids||[];if(!restored.length){render();focusLibraryResults();return;}
 let index=libraryTrashFocus.length-1;for(;index>=0;index--)if(libraryTrashFocus[index].ids.some(id=>restored.includes(id)))break;const previous=index>=0?libraryTrashFocus[index]:null;if(index>=0)libraryTrashFocus.splice(index);
 const visible=libraryItems(),value=visible.find(value=>restored.includes(value.id));
 if(value){select(value);if(previous?.preview||ui.preview)ui.preview=value.id;}else reconcileLibraryFocus();render();focusLibraryResults();
}
async function takeDown(ids=selectedIds(),{keepFocus=false}={}){if(!ids.length||!await flushPreview())return;const values=currentItems();const restore=ui.preview||ui.focus;
 // Like macOS, the card cross keeps a focus it did not remove; Take down continues right of the removed focus, then left.
 const keep=keepFocus&&!ids.includes(restore)&&values.some(value=>value.id===restore),at=ids.includes(restore)?values.findIndex(value=>value.id===restore):values.findIndex(value=>ids.includes(value.id));
 const next=keep?values.find(value=>value.id===restore):[...values.slice(at+1),...values.slice(0,at+1).reverse()].find(value=>!ids.includes(value.id));const hadPreview=!!ui.preview;const result=await command('remove',{ids});if(!result)return;ui.undoFocus.push({id:restore,preview:hadPreview,kind:ui.active});if(ui.undoFocus.length>32)ui.undoFocus.shift();const kept=[...ui.selected].filter(id=>!ids.includes(id));ui.selected=keep?new Set(kept.length?kept:[restore]):new Set(next?[next.id]:[]);ui.focus=next?.id||null;if(next&&ui.view!=='library')ui.pages[next.kind]=Math.floor(Math.max(0,values.filter(value=>!ids.includes(value.id)).findIndex(value=>value.id===next.id))/shelfPageSize());ui.preview=hadPreview?next?.id||restore:null;ui.editor=null;ui.zoom=1;ui.pan={x:0,y:0};render();}
async function undoTakeDown(){const last=ui.undoFocus.pop();const result=await command('undo'),restored=last&&item(last.id);/* Undo can leave a text or link that was copied again in Trash; the selection then stays where it is. */if(result&&restored&&!restored.trashedAt&&!restored.hiddenFromShelf){ui.active=last.kind;select(restored);if(last.preview)ui.preview=last.id;render();}}
function startName(ids=selectedIds()){const values=ids.map(item).filter(Boolean);if(!values.length)return;openModal({type:'name',ids:values.map(value=>value.id),index:0,name:values[0].name||''});setTimeout(()=>document.getElementById('name-input')?.select(),0);}
function startFolder(ids=selectedIds(),{pinning=true}={}){if(ids.length)openModal({type:'folder',ids:[...ids],pinning,query:'',index:0});}
function startTags(ids=selectedIds()){if(ids.length)openModal({type:'tags',ids:[...ids],value:'',query:''});}
function openFolderAction(action,id){
 const folder=state.folders.find(folder=>folder.id===id);if(!folder){closeModal();toast('Folder unavailable.');return;}
 if(action==='rename-folder')openModal({type:'rename-folder',title:'Rename folder',id:folder.id,value:folder.name});
 else if(action==='new-subfolder'){if(folder.parentId){closeModal();return;}openModal({type:'new-folder',title:'New folder',value:'',parentId:folder.id});}
 else if(action==='remove-folder')openModal({type:'confirm',title:'Remove folder',label:'Remove folder',message:t('Remove this folder and its subfolders? Item content remains in the library.'),command:'removeFolder',payload:{id:folder.id}});
}
function openTagAction(action,tag){
 if(!state.items.some(value=>value.tags?.includes(tag))){closeModal();return;}
 if(action==='rename-tag')openModal({type:'rename-tag',title:'Rename tag',tag,value:tag});
 else if(action==='remove-global-tag')openModal({type:'confirm',title:'Remove this tag?',label:'Remove tag',message:t('Its contents stay in your library.'),command:'deleteTag',payload:{tag}});
}
async function confirmModal(){const modal=ui.modal;if(!modal||modal.saving)return;modal.saving=true;try{
 if(modal.type==='actions'){const option=currentModalOptions()[modal.index||0];if(option&&!option.disabled){const ids=modal.contextIds,focus=modal.contextFocus;closeModal(modal);await perform(option.id,ids,focus);}return;}
 if(modal.type==='folder-actions'){const option=currentModalOptions()[modal.index||0];if(option)openFolderAction(option.id,modal.folderId);return;}
 if(modal.type==='tag-actions'){const option=currentModalOptions()[modal.index||0];if(option)openTagAction(option.id,modal.tag);return;}
 if(modal.type==='folder'){const option=currentModalOptions()[modal.index||0];if(!option)return;const result=await command(option.id?'folder':'pin',option.id?{ids:modal.ids,folderId:option.id,...(modal.pinning===false?{pinning:false}:{rememberRecent:true})}:{ids:modal.ids,value:true});if(result)closeModal(modal);return;}
 if(modal.type==='name'){const value=modal.name?.trim()||'';const result=await command('name',{ids:[modal.ids[modal.index]],name:value});if(!result||ui.modal!==modal)return;if(modal.index<modal.ids.length-1){modal.index++;modal.name=item(modal.ids[modal.index])?.name||'';renderOverlay();setTimeout(()=>{if(ui.modal===modal)document.getElementById('name-input')?.select();},0);}else closeModal(modal);return;}
 if(modal.type==='tags'){const tags=(modal.value||'').split(',').map(value=>value.trim()).filter(Boolean);for(const id of modal.ids){const value=item(id);if(value&&!await command('tag',{ids:[id],tags:[...new Set([...(value.tags||[]),...tags])]}))return;}closeModal(modal);return;}
 if(modal.type==='record'){if(!modal.recordingReady)return;const key=canonicalShortcut(modal.key||'');
  if(modal.global&&key&&!key.split('+').some(part=>['Ctrl','Alt','Meta'].includes(part))){toast('Use Control or Alt with a key for a global shortcut.');return;}
  if(!modal.global&&key){const contexts=['shelves','library','imagePreview','textPreview','linkPreview','imageMarkup','textEditing','settings'];// A preview takes its shortcuts from the view it opened from, so check both views, as macOS validate() checks every context.
   const conflict=Object.keys(DEFAULT_KEYS).find(action=>action!==modal.action&&['shelves','library'].some(view=>contexts.some(context=>shortcutAllowed(modal.action,context,view)&&shortcutCandidates(action,context,view).includes(key))));if(conflict){toast(t('This shortcut is already used for %@').replace('%@',t(ACTION_TITLES[conflict])));return;}}
  let saved=modal.global?globalAccelerator(key):key;const previous=state.settings.shortcuts?.[modal.action]||'';if(modal.global&&canonicalShortcut(previous)===saved)saved=previous;
  await command('setSettings',{recordingToken:modal.recordingToken,patch:{[modal.global?'shortcuts':'localShortcuts']:{[modal.action]:saved}}});closeModal(modal);return;}
 if(modal.type==='confirm'){if(modal.command==='trash'&&ui.view==='library'){if(await trashLibrarySelection(modal.payload.ids)&&ui.modal===modal)closeModal(modal);return;}const activeFolderRemoved=modal.command==='removeFolder'&&ui.scope==='folder'&&folderSubtreeContains(modal.payload?.id,ui.folder);const activeTagRemoved=modal.command==='deleteTag'&&ui.scope==='tag'&&ui.tag===modal.payload?.tag;const result=await command(modal.command,modal.payload);if(result&&ui.modal===modal){if(modal.command==='deleteTag'){if(activeTagRemoved){ui.scope='saved';ui.tag=null;ui.favoritesOnly=false;}ui.filterTags=ui.filterTags.filter(tag=>tag!==modal.payload.tag);}if(activeFolderRemoved){ui.scope='saved';ui.folder=null;}if((modal.command!=='removeFolder'&&modal.command!=='deleteTag')||activeFolderRemoved||activeTagRemoved){ui.selected.clear();ui.preview=null;ui.focus=null;focusFirst();}render();closeModal(modal);}return;}
 if(modal.type==='new-folder'){const name=modal.value?.trim();if(!name)return;const result=await command('createFolder',{name,parentId:modal.parentId||null});if(result&&ui.modal===modal){if(modal.returnTo){ui.modal=modal.returnTo;renderOverlay();}else closeModal(modal);}return;}
 if(modal.type==='rename-folder'){if(await command('renameFolder',{id:modal.id,name:modal.value.trim()}))closeModal(modal);return;}
 if(modal.type==='rename-tag'){const next=await command('renameTag',{tag:modal.tag,name:modal.value.trim()});if(next&&ui.modal===modal){const name=typeof next.result?.name==='string'?next.result.name:modal.tag;if(ui.scope==='tag'&&ui.tag===modal.tag)ui.tag=name;ui.filterTags=[...new Set(ui.filterTags.map(tag=>tag===modal.tag?name:tag))];closeModal(modal);reconcileLibraryFocus();render();}return;}
 if(modal.type==='new-note'){const result=await command('newNote',{text:modal.value||'New note'});if(result&&ui.modal===modal){closeModal(modal);ui.scope='saved';ui.favoritesOnly=false;ui.type='all';ui.sort='newest';ui.days=0;ui.domain='';ui.search='';ui.filterTags=[];ui.searchMode='all';await command('library');if(result.result?.id){select(item(result.result.id));await openPreview(result.result.id);ui.textDraft=item(result.result.id)?.text||'';ui.editingText=true;renderOverlay();setTimeout(()=>document.getElementById('text-editor')?.focus(),0);}}return;}
 if(modal.type==='annotation'){if(ui.view==='capture'&&ui.captureSession&&modal.value){annotationEngine.addText(ui.captureSession.doc,{x:modal.x,y:modal.y},modal.value,ui.captureSession.style);closeModal(modal);render();return;}if(ui.editor&&modal.value){const doc=ui.editor.doc;if(modal.annotationIndex!=null&&doc.annotations[modal.annotationIndex]?.type==='text'){annotationEngine.checkpoint(doc);doc.annotations[modal.annotationIndex].text=modal.value;}else annotationEngine.addText(doc,{x:modal.x,y:modal.y},modal.value,ui.editor.style);ui.editor.dirty=true;}closeModal(modal);drawEditor();return;}
 }finally{modal.saving=false;}}
async function perform(action,capturedIds=null,capturedFocus=null){if(ui.videoTrim&&!['markup','actions','pin','name','folder','tag'].includes(action)&&!await cancelVideoTrim())return;if(!await flushInspectorDrafts())return;const ids=capturedIds||selectedIds(),focused=capturedFocus||ui.preview||ui.focus;const value=item(ids.includes(focused)?focused:ids[0]);if(ids.length>1&&['edit','markup','crop',...Object.keys(MARKUP_TOOLS)].includes(action))return;switch(action){
case 'shelves':if(!await flushPreview())break;releaseShortcutRecording(ui.modal);ui.editor=null;ui.editingText=false;ui.search='';ui.searchOpen=false;ui.preview=null;ui.modal=null;await command('show');focusFirst();render();break;
case 'library':if(!await flushPreview())break;ui.editor=null;ui.editingText=false;ui.preview=null;ui.search='';ui.searchOpen=false;await command('library');reconcileLibraryFocus();render();focusLibraryResults();break;
case 'clear-history':if(!await flushPreview())break;{const kind=ui.view==='settings'?ui.historyCleanupKind:'all',ids=unsavedHistoryCandidates(kind).map(value=>value.id);if(ids.length)openModal({type:'confirm',title:'Clear unsaved copies?',message:t('%d unsaved copies will move to recoverable Library Trash. Pinned items, saved items, folders, tags and original files are kept.').replace('%d',String(ids.length)),command:'clearUnsavedHistory',payload:{kind,ids,captures:Object.fromEntries(ids.map(id=>{const value=item(id);return[id,{revision:value.captureRevision??null,createdAt:value.createdAt,updatedAt:value.updatedAt,lastCopiedAt:value.lastCopiedAt??null}];}))}});}break;
case 'settings':if(!await flushPreview())break;releaseShortcutRecording(ui.modal);ui.editor=null;ui.editingText=false;ui.preview=null;ui.modal=null;await command('settings');break;
case 'hide':if(!await flushPreview())break;releaseShortcutRecording(ui.modal);ui.editor=null;ui.editingText=false;ui.preview=null;ui.modal=null;await command('hide');break;
case 'copy':await copySelection(true,false,ids);break;
case 'paste':await copySelection(false,true,ids);break;
case 'preview':if(ui.preview)await closePreview();else if(value)await openPreview(value.id);break;
case 'close':if(ui.preview)await closePreview();else if(ui.searchOpen){ui.search='';ui.searchOpen=false;focusFirst();render();}else await perform('hide');break;
case 'close-preview':await closePreview();break;
case 'previous':await move(-1);break;case 'next':await move(1);break;
case 'up':await move(-1,{vertical:true});break;case 'down':await move(1,{vertical:true});break;
case 'first':await move(-1,{boundary:true});break;case 'last':await move(1,{boundary:true});break;
case 'extendPrevious':case 'extendNext':case 'extendUp':case 'extendDown':await move(['extendPrevious','extendUp'].includes(action)?-1:1,{extend:true,vertical:['extendUp','extendDown'].includes(action)});break;
case 'previousPage':await move(-1,{page:true});break;case 'nextPage':await move(1,{page:true});break;
case 'pin':if(ids.length){await command('pin',{ids});if(ui.view==='library'){reconcileLibraryFocus();render();focusLibraryResults();}}break;
case 'pinnedOnly':if(ui.view==='library'){if(!await flushPreview())break;if(ui.scope==='pinned'){ui.scope='saved';ui.favoritesOnly=false;}else ui.favoritesOnly=!ui.favoritesOnly;reconcileLibraryFocus();}else{if(!await flushPreview())break;ui.pinned[ui.active]=!ui.pinned[ui.active];if(ui.preview){const values=rowItems(ui.active);ui.preview=values[0]?.id||null;}focusFirst();}render();break;
case 'folder':startFolder(ids);break;case 'name':startName(ids);break;case 'tag':startTags(ids);break;
case 'remove':if(ui.view==='library')await trashLibrarySelection(ids);else await takeDown(ids);break;case 'undo':await undoTakeDown();break;
case 'undoTrash':await undoLibraryTrash();break;
case 'focusNextPane':await cycleLibraryPane(1);break;case 'focusPreviousPane':await cycleLibraryPane(-1);break;
case 'newNote':if(await flushPreview())await perform('new-note');break;case 'newFolder':if(await flushPreview())await perform('new-folder');break;
case 'trash':case 'delete':if(ids.length)openModal({type:'confirm',title:action==='delete'?'Delete permanently':'Move to Trash',label:action==='delete'?'Delete permanently':'Move to Trash',message:action==='delete'?`Permanently remove ${ids.length} records? This cannot be undone.`:t('Move %d items to recoverable Trash?').replace('%d',String(ids.length)),command:action,payload:{ids}});break;
case 'restore':if(ids.length){const restored=await command('restore',{ids});if(restored&&ui.view==='library'&&ui.scope==='trash'){reconcileLibraryFocus();render();}}break;
case 'export':if(ids.length)await command('export',{ids});break;
case 'open':if(value?.kind==='link')await command('openLink',{id:value.id});break;
case 'saveImageFile':case 'output-save':case 'saveImageFileAs':case 'output-saveAs':case 'output-copyLocation':case 'output-reveal':case 'output-print':case 'output-share':case 'output-extractText':case 'output-scanCode':if(outputItem(value?.id))await runOutput({saveImageFile:'save','output-save':'save',saveImageFileAs:'saveAs','output-saveAs':'saveAs'}[action]||action.slice(7),value.id);break;
case 'outputMenu':if(outputItem(value?.id))await openOutputMenu(value.id,outputAnchor(value.id));break;
case 'copyOCR':if(value?.kind==='image'&&!recording(value)){toast('Recognizing image text…');const result=await command('ocr',{id:value.id});if(result){const text=result.result?.text||item(value.id)?.ocrText||'';if(text){await command('copyOCR',{id:value.id}).then(copy=>{if(!copy)toast(text.slice(0,160));});}else toast('No readable text found.');}}break;
case 'edit':if(value?.kind==='text'){if(!ui.preview)await openPreview(value.id);beginTextPreviewEditing(value);}break;
case 'finish-text':case 'finishEditing':await finishText();break;
case 'markup':if(!ui.preview&&ui.view==='shelves'&&recording(value))break;if(recording(value)){if(ui.videoTrim)await cancelVideoTrim();else{if(!ui.preview)await openPreview(value.id);beginVideoTrim();}}else if(value?.kind==='image'){if(ui.editor)await saveImage(true);else{if(!ui.preview)await openPreview(value.id);await beginImageEdit('select');}}break;
case 'crop':if(value?.kind==='image'&&!recording(value)){if(ui.editor?.tool==='crop')cancelImageCrop();else{if(!ui.preview)await openPreview(value.id);await beginImageEdit('crop');}}break;
case 'actions':openModal({type:'actions',query:'',index:0,contextIds:[...ids],contextFocus:value?.id||null,contextSurface:shortcutContext()});break;
case 'search':releaseShortcutRecording(ui.modal);ui.modal=null;if(ui.view==='settings')await command('show');if(ui.view!=='library')ui.searchOpen=true;ui.searchEditing=true;render();setTimeout(()=>document.getElementById('search-input')?.focus(),0);break;
case 'librarySearch':if(ui.view==='library'){const field=document.getElementById('search-input');field?.focus();field?.select?.();}break;
case 'selectAll':ui.selected=new Set(currentItems().map(value=>value.id));render();break;
case 'switchShelf':{if(!await flushPreview())break;ui.editor=null;const kinds=visibleKinds();ui.active=kinds[(kinds.indexOf(ui.active)+1)%kinds.length];const first=rowItems(ui.active)[0];select(first);if(ui.preview)ui.preview=first?.id||null;ui.zoom=1;ui.pan={x:0,y:0};render();break;}
case 'toggleImages':case 'toggleTexts':case 'toggleLinks':{const kind=action==='toggleImages'?'image':action==='toggleTexts'?'text':'link';const kinds=visibleKinds();if(kinds.length===1&&kinds.includes(kind)){await perform('hide');break;}await command('setSettings',{patch:{visibleKinds:kinds.includes(kind)?kinds.filter(value=>value!==kind):KINDS.filter(value=>kinds.includes(value)||value===kind)}});render();break;}
case 'toggleShelves':await command('setSettings',{patch:{visibleKinds:visibleKinds().length===1?KINDS:[ui.active]}});break;
case 'allTypes':case 'images':case 'texts':case 'links':if(ui.view==='library'){ui.type={allTypes:'all',images:'image',texts:'text',links:'link'}[action];focusFirst();render();}break;
case 'new-note':openModal({type:'new-note',title:'New note',label:'Content',value:'',multiline:true});break;
case 'new-folder':openModal({type:'new-folder',title:'New folder',value:'',parentId:null});break;
case 'capture':await command('capture');break;case 'import':await command('import');break;
case 'retain':if(ids.length)await command('retain',{ids});break;
case 'refresh-link':if(value?.kind==='link')await command('refreshLink',{id:value.id});break;
case 'open-item-file':case 'reveal-item-file':if(value?.kind==='image')await command(action==='open-item-file'?'openFile':'revealFile',{id:value.id});break;
case 'edit-details':if(value){if(!await flushPreview())break;ui.preview=null;ui.editor=null;ui.editingText=false;await command('library');if(!libraryItems().some(entry=>entry.id===value.id)){ui.scope=value.trashedAt?'trash':saved(value)?'saved':'recent';ui.favoritesOnly=false;ui.type='all';ui.days=0;ui.domain='';ui.search='';ui.filterTags=[];ui.searchMode='all';}select(item(value.id));ui.inspectorVisible=true;render();document.getElementById('detail-name')?.focus();}break;
case 'grid':case 'list':await setLibraryLayout({list:action==='list'});break;
case 'toggle-sidebar':await setLibraryLayout({sidebarVisible:!ui.sidebarVisible});break;
case 'toggle-inspector':await setLibraryLayout({inspectorVisible:!ui.inspectorVisible});break;
case 'toggle-filters':ui.filtersOpen=!ui.filtersOpen;render();break;
case 'clear-filters':ui.favoritesOnly=false;ui.search='';ui.searchMode='all';ui.type='all';ui.days=0;ui.domain='';ui.filterTags=[];focusFirst();render();break;
case 'reset-zoom':ui.zoom=1;ui.pan={x:0,y:0};updateTransform();break;
case 'zoom-in':ui.zoom=Math.min(4,Number((ui.zoom*1.25).toFixed(2)));updateTransform();break;
case 'zoom-out':ui.zoom=Math.max(0.5,Number((ui.zoom/1.25).toFixed(2)));if(Math.abs(ui.zoom-1)<0.03){ui.zoom=1;ui.pan={x:0,y:0};}updateTransform();break;
case 'image-undo':imageUndo();renderOverlay();break;case 'image-redo':imageUndo(true);renderOverlay();break;
case 'delete-annotation':if(ui.editor&&annotationEngine.deleteSelected(ui.editor.doc)){ui.editor.dirty=true;drawEditor();renderOverlay();}break;
case 'clear-annotations':if(ui.editor?.doc.annotations.length){clearEditorMarkup();renderOverlay();}break;
case 'image-save':await saveImage(false);break;case 'image-finish':await saveImage(true);break;
case 'annotation-style':if(value?.kind==='image'){if(!ui.preview)await openPreview(value.id);if(!ui.editor)await beginImageEdit();document.getElementById('ink-color')?.focus();}break;
case 'check-updates':ui.settingsTab='updates';await command('settings');if(state.update?.supported!==false)await command('checkUpdates');break;
case 'install-update':if(await flushPreview())await command('installUpdate');break;
case 'quit':if(await flushPreview())await command('quit');break;
default:
 if(Object.hasOwn(MARKUP_TOOLS,action)){if(value?.kind==='image'&&!recording(value)){if(!ui.preview)await openPreview(value.id);await beginImageEdit(MARKUP_TOOLS[action]);}}
 else if(/^select[1-9]$/.test(action)){const index=Number(action.slice(6))-1,value=rowItems(ui.active)[(ui.pages[ui.active]||0)*shelfPageSize()+index];if(index<shelfPageSize()&&value){select(value);render();}}
 else if(action.startsWith('scope-')){if(!await flushPreview())break;ui.preview=null;ui.editor=null;ui.editingText=false;ui.scope=action.slice(6);ui.search='';await command('library');focusFirst();render();}
 else if(action.startsWith('settings-')){ui.settingsTab=action.slice(9);await perform('settings');}
 else if(action.startsWith('sort-')){if(!await flushPreview())break;ui.sort=action.slice(5);reconcileLibraryFocus();render();revealFocused();}
 else if(action.startsWith('days-')){ui.days=Number(action.slice(5));focusFirst();render();}
 else if(action.startsWith('folder.rename.'))openFolderAction('rename-folder',action.slice(14));
 else if(action.startsWith('folder.new.'))openFolderAction('new-subfolder',action.slice(11));
 else if(action.startsWith('folder.delete.'))openFolderAction('remove-folder',action.slice(14));
 else if(action.startsWith('tag.rename.'))openTagAction('rename-tag',decodeURIComponent(action.slice(11)));
 else if(action.startsWith('tag.delete.'))openTagAction('remove-global-tag',decodeURIComponent(action.slice(11)));
 else if(action.startsWith('folder.open.')){if(!await flushPreview())break;ui.preview=null;ui.scope='folder';ui.folder=action.slice(12);ui.search='';await command('library');focusFirst();render();}
 else if(action.startsWith('folder.assign.')){if(ids.length)await command('folder',{ids,folderId:action.slice(14),pinning:false});}
 else if(action.startsWith('folder.remove.')){if(ids.length)await command('unassign',{ids,folderId:action.slice(14)});}
 else if(action.startsWith('tag.open.')){if(!await flushPreview())break;ui.preview=null;ui.scope='tag';ui.tag=decodeURIComponent(action.slice(9));ui.search='';await command('library');focusFirst();render();}
 break;
}}
function imageFingerprint(value){return JSON.stringify([value?.annotations||[],value?.crop||null,value?.mediaUrl||'']);}
// A surface packet can supersede a command reply before its full content
// broadcast arrives. Bind undo history to the acknowledged saved generation,
// rather than the older image that happens to be rendered at that instant.
function rememberImageHistory(editor,savedValue=item(editor.id)){imageHistories.delete(editor.id);imageHistories.set(editor.id,{history:clone(editor.doc.history),redo:clone(editor.doc.redo),saved:imageFingerprint(savedValue)});while(imageHistories.size>32)imageHistories.delete(imageHistories.keys().next().value);}
async function undoImagePreview(redo=false){const value=item(ui.preview),history=imageHistories.get(value?.id);if(value?.kind!=='image'||!history||(redo?history.redo:history.history).length===0)return;await beginImageEdit('select');if(!ui.editor?.base.naturalWidth)return;imageUndo(redo);await saveImage(true);}
function cropDocumentState(doc){return{annotations:clone(doc.annotations),crop:clone(doc.crop),nextNumber:doc.nextNumber};}
function startCropTransaction(editor,returnToMarkup){const doc=editor.doc;editor.beforeCrop=clone(doc.crop);editor.beforeCropDirty=editor.dirty;editor.beforeCropDocument=cropDocumentState(doc);editor.beforeCropHistory=clone(doc.history);editor.beforeCropRedo=clone(doc.redo);editor.cropHistoryCommitted=false;editor.cropReturnToMarkup=returnToMarkup;}
function restoreCropTransaction(editor){const doc=editor.doc;doc.crop=clone(editor.beforeCrop);editor.dirty=!!editor.beforeCropDirty;doc.history=clone(editor.beforeCropHistory||doc.history);doc.redo=clone(editor.beforeCropRedo||doc.redo);editor.cropHistoryCommitted=false;}
function commitCropTransaction(editor){if(editor.tool!=='crop'||editor.cropHistoryCommitted)return;const doc=editor.doc,crop=doc.crop;if(crop&&crop.x===0&&crop.y===0&&crop.width===editor.base.naturalWidth&&crop.height===editor.base.naturalHeight)doc.crop=null;const current=cropDocumentState(doc),previous=editor.beforeCropDocument||{...cropDocumentState(doc),crop:clone(editor.beforeCrop)};const changed=JSON.stringify(current)!==JSON.stringify(previous);doc.history=clone(editor.beforeCropHistory||doc.history);doc.redo=clone(editor.beforeCropRedo||doc.redo);if(changed){doc.history.push(previous);if(doc.history.length>80)doc.history.shift();doc.redo=[];}editor.dirty=!!editor.beforeCropDirty||changed;editor.cropHistoryCommitted=true;}
async function beginImageEdit(tool='select'){const value=item(ui.preview);if(value?.kind!=='image'||recording(value))return;if(ui.editor){if(tool==='crop'){if(ui.editor.tool==='crop')return;startCropTransaction(ui.editor,true);}ui.editor.tool=tool;renderOverlay();return;}const image=new Image();image.crossOrigin='anonymous';const prior=imageHistories.get(value.id),history=prior?.saved===imageFingerprint(value)?prior:null;const doc=annotationEngine.createDocument({annotations:value.annotations||[],crop:value.crop});doc.history=clone(history?.history||[]);doc.redo=clone(history?.redo||[]);const editor={id:value.id,tool,base:image,doc,savedDocument:JSON.stringify([value.annotations||[],value.crop??null]),style:{...annotationEngine.DEFAULT_STYLE},beforeCrop:clone(value.crop),cropReturnToMarkup:false,beforeCropDirty:false,dirty:false};if(tool==='crop')startCropTransaction(editor,false);ui.editor=editor;ui.zoom=1;ui.pan={x:0,y:0};const loaded=new Promise(resolve=>{image.onload=()=>{if(ui.editor===editor)renderOverlay();resolve();};image.onerror=()=>{if(ui.editor===editor){ui.editor=null;toast(t('The original image could not be opened.'));renderOverlay();}resolve();};});image.src=value.originalMediaUrl||value.mediaUrl;renderOverlay();await loaded;}
function cancelImageCrop(){if(!ui.editor||ui.editor.tool!=='crop')return;const editor=ui.editor;restoreCropTransaction(editor);if(editor.cropReturnToMarkup){editor.tool='select';drawEditor();}else ui.editor=null;renderOverlay();}
async function applyImageCrop(){const editor=ui.editor;if(!editor||editor.tool!=='crop')return;const finish=!editor.cropReturnToMarkup;if(await saveImage(finish)&&ui.editor===editor){editor.tool='select';renderOverlay();}}
function clone(value){return value==null?value:JSON.parse(JSON.stringify(value));}
function imageUndo(redo=false){const editor=ui.editor;if(!editor)return;if(editor.tool==='crop'){restoreCropTransaction(editor);editor.tool='select';}if(!(redo?annotationEngine.redo:annotationEngine.undo)(editor.doc))return;editor.dirty=true;renderOverlay();}
// A crop session records its own history entry in commitCropTransaction.
function editorCheckpoint(editor){if(editor.tool!=='crop')annotationEngine.checkpoint(editor.doc);}
function clearEditorMarkup({annotations=true,crop=false}={}){const editor=ui.editor,doc=editor.doc;editorCheckpoint(editor);if(annotations){doc.annotations=[];doc.selected=null;}if(crop)doc.crop=null;editor.dirty=true;drawEditor();}
// Toolbar style controls. Only these DEFAULT_STYLE keys reach applyStyle, and a key
// listed in MARKUP_STYLE_TYPES edits a selected annotation only of those types.
const MARKUP_FONTS=['sans-serif','serif','monospace','cursive'];
const MARKUP_STYLE_CONTROLS={'ink-color':['color',target=>target.value],'fill-color':['fillColor',target=>target.value],'font-color':['fontColor',target=>target.value],'ink-width':['widthPx',target=>Number(target.value)],'text-size':['fontSize',target=>Number(target.value)],'font-family':['fontFamily',target=>MARKUP_FONTS.includes(target.value)?target.value:annotationEngine.DEFAULT_STYLE.fontFamily],'ink-fill':['fill',target=>!!target.checked],'shadow':['shadow',target=>!!target.checked],'strength':['strength',target=>Math.max(1,Math.min(100,Number(target.value)||annotationEngine.DEFAULT_STYLE.strength))]};
const MARKUP_STYLE_TYPES={fontSize:['text','number'],fontFamily:['text','number'],fontColor:['text'],strength:['blur','pixelate']};
// The Library editor and the capture overlay are both markup surfaces ({tool,doc,style}).
// Capture renders the same controls under capture- ids so no DOM id is shared.
const CAPTURE_CONTROL_IDS={'ink-color':'capture-color','ink-width':'capture-width','ink-fill':'capture-fill','fill-color':'capture-fill-color','text-size':'capture-text-size','font-family':'capture-font-family','font-color':'capture-font-color','shadow':'capture-shadow','strength':'capture-strength','stamp-number':'capture-stamp-number'};
const CAPTURE_CONTROL_NAMES=Object.fromEntries(Object.entries(CAPTURE_CONTROL_IDS).map(([name,id])=>[id,name]));
function markupControl(target){const captureName=CAPTURE_CONTROL_NAMES[target.id];if(captureName)return ui.captureSession?{surface:ui.captureSession,name:captureName,changed:drawCaptureCanvas}:null;if(ui.editor&&(MARKUP_STYLE_CONTROLS[target.id]||target.id==='stamp-number'))return{surface:ui.editor,name:target.id,changed:()=>{ui.editor.dirty=true;drawEditor();}};return null;}
// A style picked with any tool but select is for the next shape; only select edits the selection.
// The main colour also sets the text colour (the text colour picker can override it afterwards).
function setMarkupStyle({surface,name,changed},control){const [key,read]=MARKUP_STYLE_CONTROLS[name];const value=read(control);surface.style[key]=value;if(key==='color'){surface.style.fontColor=value;const picker=document.getElementById(surface===ui.captureSession?CAPTURE_CONTROL_IDS['font-color']:'font-color');if(picker)picker.value=value;}const doc=surface.doc,selected=surface.tool==='select'?doc.annotations[doc.selected]:null;if(!selected||MARKUP_STYLE_TYPES[key]&&!MARKUP_STYLE_TYPES[key].includes(selected.type))return;if(annotationEngine.applyStyle(doc,key==='color'&&selected.type==='text'?{color:value,fontColor:value}:{[key]:value}))changed();}
function markupStyleControls(surface,id=name=>name){const s=surface.style,doc=surface.doc,kind=surface.tool==='select'?doc.annotations[doc.selected]?.type:surface.tool,off=types=>types.includes(kind)?'':'disabled',sized=['text','number'];return `<input type="color" id="${id('ink-color')}" value="${attr(s.color)}" aria-label="${attr(t('Annotation color'))}"><select id="${id('ink-width')}" aria-label="${attr(t('Stroke width'))}">${[3,7,14,25].map(width=>`<option value="${width}" ${s.widthPx===width?'selected':''}>${width}px</option>`).join('')}</select><label class="check-label">${esc(t('Fill'))}<input type="checkbox" id="${id('ink-fill')}" ${s.fill?'checked':''} aria-label="${attr(t('Fill shapes'))}" ${off(['rectangle','ellipse'])}></label><input type="color" id="${id('fill-color')}" value="${attr(s.fillColor)}" aria-label="${attr(t('Fill color'))}" ${off(['rectangle','ellipse','number'])}><select id="${id('text-size')}" aria-label="${attr(t('Text size'))}" ${off(sized)}>${[24,40,64,96].map(size=>`<option value="${size}" ${s.fontSize===size?'selected':''}>${size}px</option>`).join('')}</select><select id="${id('font-family')}" aria-label="${attr(t('Font'))}" ${off(sized)}>${MARKUP_FONTS.map(font=>`<option value="${attr(font)}" ${s.fontFamily===font?'selected':''}>${esc(font)}</option>`).join('')}</select><input type="color" id="${id('font-color')}" value="${attr(s.fontColor)}" aria-label="${attr(t('Text color'))}" ${off(['text'])}><label class="check-label">${esc(t('Shadow'))}<input type="checkbox" id="${id('shadow')}" ${s.shadow?'checked':''} aria-label="${attr(t('Drop shadow'))}" ${off(['line','arrow','rectangle','ellipse','text'])}></label><input type="range" id="${id('strength')}" min="1" max="100" value="${s.strength}" aria-label="${attr(t('Effect strength'))}" ${off(['blur','pixelate'])}><input type="number" id="${id('stamp-number')}" min="1" step="1" value="${doc.nextNumber}" aria-label="${attr(t('Next number'))}" ${surface.tool==='number'?'':'disabled'}>`;}
// Retain the decoded original and its native image layer. Pointer samples only
// update the transparent vector/crop overlay; export still flattens at full size.
function mountEditorDocument(editor,retained){const placeholder=document.getElementById('markup-canvas')?.closest('.image-document');if(!placeholder)return;if(retained?.markupEditor===editor){placeholder.replaceWith(retained);retained.style.transform=`translate(${ui.pan.x}px,${ui.pan.y}px) scale(${ui.zoom})`;}else{placeholder.markupEditor=editor;const image=document.getElementById('markup-base');editor.base.id='markup-base';editor.base.alt='';editor.base.draggable=false;editor.base.setAttribute('aria-hidden','true');if(image!==editor.base)image?.replaceWith(editor.base);}}
function drawEditor(){const editor=ui.editor;if(!editor||editor.redrawPending)return;editor.redrawPending=true;requestAnimationFrame(()=>{editor.redrawPending=false;if(ui.editor===editor)paintEditor(editor);});}
function drawSelectionOutline(c,doc,width){const selected=doc.annotations[doc.selected];if(selected){const b=annotationEngine.annotationBounds(selected);c.save();c.strokeStyle='#84c8ff';c.lineWidth=Math.max(2,width/700);c.setLineDash([width/130,width/200]);c.strokeRect(b.x-7,b.y-7,b.width+14,b.height+14);c.setLineDash([]);c.fillStyle='#bde7ff';const size=Math.max(12,width/80);c.fillRect(b.x+b.width-size/2,b.y+b.height-size/2,size,size);c.restore();}}
function paintEditor(editor){const canvas=document.getElementById('markup-canvas');if(!canvas||!editor.base.complete||!editor.base.naturalWidth)return;const width=editor.base.naturalWidth,height=editor.base.naturalHeight;if(width*height>80000000){toast('Image exceeds the editable pixel limit.');return;}if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}const c=canvas.getContext('2d');c.clearRect(0,0,width,height);annotationEngine.drawAnnotations(c,editor.doc.annotations,{base:editor.base,clip:{x:0,y:0,width,height}});if(editor.tool==='crop'&&editor.doc.crop){const b=editor.doc.crop;c.save();c.fillStyle='#0009';c.fillRect(0,0,width,b.y);c.fillRect(0,b.y+b.height,width,height-b.y-b.height);c.fillRect(0,b.y,b.x,b.height);c.fillRect(b.x+b.width,b.y,width-b.x-b.width,b.height);c.strokeStyle='#95d5ff';c.lineWidth=Math.max(2,width/500);c.strokeRect(b.x,b.y,b.width,b.height);const size=Math.max(10,width/90);for(const [x,y]of[[b.x,b.y],[b.x+b.width/2,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height/2],[b.x+b.width,b.y+b.height/2],[b.x,b.y+b.height],[b.x+b.width/2,b.y+b.height],[b.x+b.width,b.y+b.height]]){c.fillStyle='#ffffff';c.fillRect(x-size/2,y-size/2,size,size);}c.restore();}drawSelectionOutline(c,editor.doc,width);canvas.dataset.overlayReady='true';}
function canvasPoint(event){const canvas=document.getElementById('markup-canvas');const rect=canvas.getBoundingClientRect();return{x:Math.max(0,Math.min(canvas.width,(event.clientX-rect.left)/rect.width*canvas.width)),y:Math.max(0,Math.min(canvas.height,(event.clientY-rect.top)/rect.height*canvas.height))};}
function within(point,rect,padding=0){return point.x>=rect.x-padding&&point.x<=rect.x+rect.width+padding&&point.y>=rect.y-padding&&point.y<=rect.y+rect.height+padding;}
function cropEdges(point,rect,tolerance){if(!rect||!within(point,rect,tolerance))return null;const edges={};if(Math.abs(point.x-rect.x)<=tolerance)edges.left=true;else if(Math.abs(point.x-rect.x-rect.width)<=tolerance)edges.right=true;if(Math.abs(point.y-rect.y)<=tolerance)edges.top=true;else if(Math.abs(point.y-rect.y-rect.height)<=tolerance)edges.bottom=true;return Object.keys(edges).length?edges:null;}
function resizedCrop(rect,edges,dx,dy,width,height){let left=rect.x,top=rect.y,right=left+rect.width,bottom=top+rect.height;if(edges.left)left=Math.max(0,Math.min(right-1,left+dx));if(edges.right)right=Math.max(left+1,Math.min(width,right+dx));if(edges.top)top=Math.max(0,Math.min(bottom-1,top+dy));if(edges.bottom)bottom=Math.max(top+1,Math.min(height,bottom+dy));return{x:left,y:top,width:right-left,height:bottom-top};}
function editorPointerDown(event){const editor=ui.editor;if(!editor)return;const point=canvasPoint(event);event.currentTarget?.setPointerCapture?.(event.pointerId);if(ui.spacePan){pointer={type:'pan',x:event.clientX,y:event.clientY,pan:{...ui.pan}};return;}if(editor.tool==='text'){openModal({type:'annotation',title:'Text annotation',label:'Text',value:'',multiline:true,x:point.x,y:point.y});return;}if(editor.tool==='crop'){if(!editor.base.naturalWidth)return;const crop=editor.doc.crop;const scale=editor.base.naturalWidth/document.getElementById('markup-canvas').getBoundingClientRect().width;const threshold=14*scale;const edges=cropEdges(point,crop,threshold);if(edges){pointer={type:'crop-resize',start:point,before:clone(crop),edges};}else if(crop&&within(point,crop)&&!(crop.x===0&&crop.y===0&&crop.width===editor.base.naturalWidth&&crop.height===editor.base.naturalHeight)){pointer={type:'crop-move',start:point,before:clone(crop)};}else{pointer={type:'crop-new',start:point,slop:2*scale};}if(pointer.type!=='crop-new')editor.dirty=true;drawEditor();return;}
const gesture=annotationEngine.beginTool(editor.doc,editor.tool,point,editor.style,{shift:event.shiftKey});if(!gesture)return;pointer={type:'annotation',start:point,gesture};if(gesture.kind==='draw')editor.dirty=true;drawEditor();}
function editorPointerMove(event){if(!pointer)return;if(pointer.type==='list-resize'){resizeListColumn(pointer.column,pointer.width+event.clientX-pointer.x);return;}if(pointer.type==='library-resize'){const side=pointer.column,delta=(event.clientX-pointer.x)*(side==='inspector'?-1:1),width=Math.round(Math.max(side==='sidebar'?180:270,Math.min(side==='sidebar'?320:400,pointer.width+delta)));ui[side+'Width']=width;const node=document.querySelector('.'+(side==='sidebar'?'sidebar':'inspector'));if(node){node.style.width=width+'px';node.style.flexBasis=width+'px';}return;}if(pointer.type==='pan'){ui.pan={x:pointer.pan.x+event.clientX-pointer.x,y:pointer.pan.y+event.clientY-pointer.y};updateTransform();return;}if(!ui.editor)return;const editor=ui.editor,point=canvasPoint(event),dx=point.x-pointer.start.x,dy=point.y-pointer.start.y;if(pointer.type==='crop-new'){/* Like macOS, a click that does not drag two screen points is no crop. */if(Math.hypot(dx,dy)<pointer.slop)return;editor.dirty=true;editor.doc.crop={x:Math.min(point.x,pointer.start.x),y:Math.min(point.y,pointer.start.y),width:Math.max(1,Math.abs(dx)),height:Math.max(1,Math.abs(dy))};}
else if(pointer.type==='crop-move'){const b=pointer.before;editor.doc.crop={...b,x:Math.max(0,Math.min(editor.base.naturalWidth-b.width,b.x+dx)),y:Math.max(0,Math.min(editor.base.naturalHeight-b.height,b.y+dy))};}
else if(pointer.type==='crop-resize'){editor.doc.crop=resizedCrop(pointer.before,pointer.edges,dx,dy,editor.base.naturalWidth,editor.base.naturalHeight);editor.dirty=true;}
else if(pointer.type==='annotation'){annotationEngine.updateTool(editor.doc,pointer.gesture,point,{shift:event.shiftKey});if(pointer.gesture.kind!=='idle')editor.dirty=true;}drawEditor();}
async function saveImage(finish=true){const editor=ui.editor;if(!editor)return true;let savedValue;try{const wasCropping=editor.tool==='crop';commitCropTransaction(editor);if(!editor.base.naturalWidth){toast('Wait for the original image to load.');return false;}if(editor.dirty&&JSON.stringify([editor.doc.annotations,editor.doc.crop??null])===editor.savedDocument)editor.dirty=false;if(editor.dirty){const full=document.createElement('canvas');full.width=editor.base.naturalWidth;full.height=editor.base.naturalHeight;const c=full.getContext('2d');c.drawImage(editor.base,0,0);annotationEngine.drawAnnotations(c,editor.doc.annotations,{base:editor.base,clip:{x:0,y:0,width:full.width,height:full.height}});let crop=editor.doc.crop;let output=full;if(crop){crop={x:Math.max(0,Math.round(crop.x)),y:Math.max(0,Math.round(crop.y)),width:Math.max(1,Math.round(crop.width)),height:Math.max(1,Math.round(crop.height))};crop.width=Math.min(crop.width,full.width-crop.x);crop.height=Math.min(crop.height,full.height-crop.y);output=document.createElement('canvas');output.width=crop.width;output.height=crop.height;output.getContext('2d').drawImage(full,crop.x,crop.y,crop.width,crop.height,0,0,crop.width,crop.height);}const sent=JSON.stringify([editor.doc.annotations,editor.doc.crop??null]);const result=await command('saveImage',{id:editor.id,dataUrl:output.toDataURL('image/png'),crop,annotations:editor.doc.annotations});if(!result)return false;savedValue=result.items?.find(value=>value.id===editor.id);editor.savedDocument=sent;editor.dirty=JSON.stringify([editor.doc.annotations,editor.doc.crop??null])!==sent;}if(finishPendingNativeState())return false;rememberImageHistory(editor,savedValue);if(finish){ui.editor=null;renderOverlay();}else if(wasCropping){editor.tool='select';renderOverlay();}return true;}catch(error){toast('Image changes could not be saved. '+(error?.message||'Keep this draft open and retry Save.'));return false;}}
function updateTransform(){const node=document.querySelector('.image-document');const stage=document.querySelector('.image-stage');if(node&&stage){const bounds=node.getBoundingClientRect();const maxX=Math.max(0,(bounds.width-stage.clientWidth)/2),maxY=Math.max(0,(bounds.height-stage.clientHeight)/2);ui.pan.x=Math.max(-maxX,Math.min(maxX,ui.pan.x));ui.pan.y=Math.max(-maxY,Math.min(maxY,ui.pan.y));stage.classList?.toggle?.('zoomed',ui.zoom>1);}if(node)node.style.transform=`translate(${ui.pan.x}px,${ui.pan.y}px) scale(${ui.zoom})`;const badge=document.getElementById('preview-zoom-badge');if(badge)badge.textContent=`${Math.round(ui.zoom*100)}%`;}
function eventShortcut(event){const parts=[];if(event.ctrlKey)parts.push('Ctrl');if(event.altKey)parts.push('Alt');if(event.shiftKey)parts.push('Shift');if(event.metaKey)parts.push('Super');const code=event.code||'';const key=code.startsWith('Key')?code.slice(3):code.startsWith('Digit')?code.slice(5):code==='Space'?'Space':event.key;if(!key||['Control','Shift','Alt','Meta','Super'].includes(key))return '';parts.push(key);return canonicalShortcut(parts.join('+'));}
function modalKey(event){const modal=ui.modal;if(!modal)return false;
 // A focused Cancel/Save/option button owns its activation. Enter from an input
 // can still run the dialog default without overriding that focus. Enter clicks on
 // keydown natively; Space clicks on keyup only if the same element saw the keydown,
 // which a background overlay rebuild in between breaks, so click it on keydown.
 const focusedButton=event.target.closest?.('button');
 if(overlays.contains?.(focusedButton)&&['Enter',' '].includes(event.key)&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.shiftKey){if(event.key===' '){event.preventDefault();if(!event.repeat)focusedButton.click();}return true;}
 if(modal.type==='record'){event.preventDefault();if(event.key==='Escape'){closeModal();return true;}if(!modal.recordingReady)return true;if(event.key==='Backspace'||event.key==='Delete'){modal.key='';renderOverlay();return true;}const shortcut=eventShortcut(event);if(shortcut){modal.key=shortcut;renderOverlay();}return true;}if(event.key==='Escape'){event.preventDefault();closeModal();return true;}if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='n'&&modal.type==='folder'){event.preventDefault();const back=modal;openModal({type:'new-folder',title:'New folder',value:'',returnTo:back});return true;}if(['actions','folder','folder-actions','tag-actions'].includes(modal.type)&&['ArrowUp','ArrowDown'].includes(event.key)){event.preventDefault();const options=currentModalOptions();let index=modal.index||0;const step=event.key==='ArrowUp'?-1:1;do{index+=step;}while(index>=0&&index<options.length&&options[index].disabled);if(index>=0&&index<options.length)modal.index=index;const value=document.getElementById('modal-query')?.value||'';renderOverlay();const field=document.getElementById('modal-query');field?.focus();field?.setSelectionRange(value.length,value.length);const selected=overlays.querySelector('.dialog-option.selected');if(['folder-actions','tag-actions'].includes(modal.type))selected?.focus();selected?.scrollIntoView({block:'nearest'});return true;}if(event.key==='Enter'&&!event.repeat&&(!(event.target instanceof HTMLTextAreaElement)||event.ctrlKey||event.metaKey)){event.preventDefault();void confirmModal();return true;}return false;}
function isEditor(target){return target instanceof HTMLElement&&(target.matches('input,textarea,select')||target.isContentEditable);}

// ---- Output actions: one entry point (runOutput) and one popup (openOutputMenu) for Library and capture.
const outputItem=id=>{const value=item(id);return value?.kind==='image'&&!recording(value)&&!value.trashedAt?value:null;};
function loadOutputImage(url){return new Promise((resolve,reject)=>{const image=new Image();image.crossOrigin='anonymous';image.onload=()=>resolve(image);image.onerror=()=>reject(new Error(t('The original image could not be opened.')));image.src=url;});}
// The CSP has connect-src 'none', so fetch() cannot read appmedia://; an img element (img-src) can.
async function encodeOutput(url,format,quality){
 const image=await loadOutputImage(url),canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
 const context=canvas.getContext('2d');if(format==='jpg'){context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);}
 context.drawImage(image,0,0);return canvas.toDataURL(format==='jpg'?'image/jpeg':'image/webp',(Number(quality)||90)/100);
}
async function saveOutput(id,mode){
 const plan=(await command('outputPlan',{id,mode}))?.result;if(!plan||plan.canceled||!plan.token)return null;
 const body={token:plan.token};
 if(plan.format!=='png'){toast(t('Saving image…'));try{body.dataUrl=await encodeOutput(item(id)?.mediaUrl,plan.format,plan.quality);}catch(error){await command('outputFailed',{token:plan.token,message:String(error?.message||t('The action could not be completed.')).slice(0,300)});return null;}}
 return (await command('outputWrite',body))?.result?.path||null;
}
async function runOutput(action,id,{app,language}={}){
 if(!outputItem(id))return false;
 if(action==='save'||action==='saveAs')return!!await saveOutput(id,action);
 const body={id,action};if(app)body.app=app;if(action==='extractText'&&language)body.languages=[language];
 let reply=await command('outputRun',body);
 if(reply?.result?.needsSave&&['copyLocation','reveal'].includes(action)){if(!await saveOutput(id,'save'))return false;reply=await command('outputRun',body);}
 return!!reply&&!reply.result?.needsSave;
}
// Only a cached outputInfo that says a tool is missing disables its palette entry; unknown stays enabled.
function outputUnavailable(id){const info=ui.outputInfo?.value;if(id==='output-share'&&info?.shareAvailable===false)return 'Sharing needs KDE Purpose (qml6).';if(id==='output-scanCode'&&info?.codeAvailable===false)return 'QR code scanning needs zbarimg (zbar).';return '';}
async function outputInfo(){
 const cached=ui.outputInfo;if(cached&&Date.now()-cached.at<60000)return cached.value;
 const info=(await command('outputInfo'))?.result;if(info)ui.outputInfo={value:info,at:Date.now()};return info||null;
}
function outputAnchor(id){const box=document.querySelector?.(ui.preview?'.preview-toolbar [data-action="output-menu"]':'[data-item-id="'+id+'"]')?.getBoundingClientRect?.();return box?{x:box.left,y:box.bottom}:{x:Math.max(8,(window.innerWidth||600)/2-110),y:80};}
function outputMenuRows(info){
 const rows=[{action:'save',label:'Save',key:hotkey('saveImageFile')},{action:'saveAs',label:'Save As…',key:hotkey('saveImageFileAs')},{action:'copyLocation',label:'Copy location'},{action:'reveal',label:'Open containing folder'},{header:'Open with'}];
 if(info.apps?.length)for(const app of info.apps)rows.push({action:'openWith',app:app.id,text:app.name});else rows.push({note:'No other applications found'});
 rows.push({action:'print',label:'Print'});if(info.shareAvailable)rows.push({action:'share',label:'Share'});
 rows.push({action:'extractText',label:'Extract text'});for(const language of info.languages||[])rows.push({action:'extractText',language:language.code,text:t('Extract text · %@').replace('%@',language.name)});
 if(info.codeAvailable)rows.push({action:'scanCode',label:'Scan barcode or QR code'});
 return rows;
}
function renderOutputMenu(){
 const root=document.getElementById('output-menu-root'),menu=ui.outputMenu;if(!root)return;
 if(!menu){root.innerHTML='';return;}
 let index=-1;const rows=outputMenuRows(menu.info);menu.rows=rows.filter(row=>row.action);
 const html=rows.map(row=>{
  if(row.header)return `<div class="output-menu-header" role="presentation">${esc(t(row.header))}</div>`;
  if(row.note)return `<div class="output-menu-note" role="presentation">${esc(t(row.note))}</div>`;
  index++;const label=row.text??t(row.label);
  return `<button class="output-menu-item ${index===menu.index?'active':''}" role="menuitem" tabindex="-1" data-action="output-run" data-output="${attr(row.action)}"${row.app?` data-app="${attr(row.app)}"`:''}${row.language?` data-language="${attr(row.language)}"`:''}><span>${esc(label)}</span>${row.key?`<kbd>${esc(row.key)}</kbd>`:''}</button>`;
 }).join('');
 root.innerHTML=`<div class="output-menu" id="output-menu" role="menu" aria-label="${attr(t('Export'))}" style="left:${Math.max(8,Math.min(menu.x,(window.innerWidth||menu.x+260)-248))}px;top:${Math.max(8,Math.min(menu.y,(window.innerHeight||menu.y+400)-120))}px">${html}</div>`;
 root.firstElementChild?.querySelector?.('.output-menu-item.active')?.scrollIntoView?.({block:'nearest'});
}
async function openOutputMenu(id,{x=40,y=80,run=runOutput}={}){
 const info=await outputInfo();if(!info)return;
 ui.outputMenu={id,x,y,index:0,info,run,rows:[]};renderOutputMenu();
}
function closeOutputMenu(){if(!ui.outputMenu)return;ui.outputMenu=null;renderOutputMenu();}
async function outputMenuKey(event){
 const menu=ui.outputMenu;if(!menu)return false;
 const move=step=>{event.preventDefault();menu.index=(menu.index+step+menu.rows.length)%menu.rows.length;renderOutputMenu();return true;};
 if(event.key==='Escape'){event.preventDefault();closeOutputMenu();return true;}
 if(event.key==='ArrowDown')return move(1);if(event.key==='ArrowUp')return move(-1);
 if(event.key==='Home'||event.key==='End'){event.preventDefault();menu.index=event.key==='Home'?0:menu.rows.length-1;renderOutputMenu();return true;}
 if(event.key==='Enter'||(event.key===' '&&!isEditor(event.target))){event.preventDefault();const row=menu.rows[menu.index];closeOutputMenu();if(row)await menu.run(row.action,menu.id,{app:row.app,language:row.language});return true;}
 if(event.key==='Tab'){event.preventDefault();return true;}
 if(['Shift','Control','Alt','Meta'].includes(event.key))return true;
 closeOutputMenu();return false;
}
document.addEventListener('keydown',async event=>{
 if(event.isComposing||event.keyCode===229)return;
 if(ui.outputMenu&&await outputMenuKey(event))return;
 if(ui.view==='mini'){
  if(event.key==='Escape'){event.preventDefault();await command('hide');return;}
  const isSearch=document.activeElement&&document.activeElement.id==='mini-search-input';
  if(!isSearch&&!event.ctrlKey&&!event.altKey&&!event.metaKey&&/^[1-9]$/.test(event.key)){
   const items=getMiniItems(),idx=Number(event.key)-1;
   if(items[idx]){event.preventDefault();await command('paste',{ids:[items[idx].id]});return;}
  }
  if(event.key==='ArrowDown'||event.key==='ArrowUp'){
   event.preventDefault();const items=getMiniItems();if(!items.length)return;
   let idx=items.findIndex(it=>it.id===ui.miniActiveId);
   if(idx===-1)idx=0;
   else if(event.key==='ArrowDown')idx=(idx+1)%items.length;
   else idx=(idx-1+items.length)%items.length;
   ui.miniActiveId=items[idx].id;
   const list=document.querySelector('.mini-list');
   if(list){
    list.querySelectorAll('.mini-item').forEach(node=>{
     node.classList.toggle('selected',node.dataset.id===ui.miniActiveId);
    });
    const activeNode=list.querySelector(`.mini-item[data-id="${ui.miniActiveId}"]`);
    activeNode?.scrollIntoView({block:'nearest'});
   }else{
    render();
   }
   return;
  }
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   const isSearch=document.activeElement&&document.activeElement.id==='mini-search-input';
   if(isSearch&&document.activeElement.value&&!event.altKey){
    const {selectionStart,selectionEnd,value}=document.activeElement;
    if(selectionStart!==selectionEnd)return;
    if(event.key==='ArrowLeft'&&selectionStart>0)return;
    if(event.key==='ArrowRight'&&selectionStart<value.length)return;
   }
   event.preventDefault();
   const filters=['all','text','image','link','pinned'];
   const curr=filters.indexOf(ui.miniFilter||'all');
   const nextIdx=event.key==='ArrowRight'?(curr+1)%filters.length:(curr-1+filters.length)%filters.length;
   switchMiniFilter(filters[nextIdx]);
   return;
  }
  if(event.key==='Enter'&&!event.shiftKey){
   event.preventDefault();const items=getMiniItems();
   const active=items.find(it=>it.id===ui.miniActiveId)||items[0];
   if(active){await command('paste',{ids:[active.id]});}
   return;
  }
  if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='c'&&!isSearch){
   event.preventDefault();const items=getMiniItems();
   const active=items.find(it=>it.id===ui.miniActiveId)||items[0];
   if(active){await command('copy',{ids:[active.id]});toast(t('Copied'));}
   return;
  }
 }
 const columnGrip=event.target.closest?.('[data-list-column]');if(columnGrip&&LIST_COLUMNS[columnGrip.dataset.listColumn]&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();const column=columnGrip.dataset.listColumn,bounds=LIST_COLUMNS[column],width=event.key==='Home'?bounds.minimum:event.key==='End'?bounds.maximum:ui.listColumns[column]+(event.key==='ArrowLeft'?-10:10);resizeListColumn(column,width);await setLibraryLayout({listColumns:{...ui.listColumns}});document.querySelector('[data-list-column="'+column+'"]')?.focus();return;}
 const sortHeader=event.target.closest?.('[data-action="sort-column"]');if(sortHeader&&['Enter',' '].includes(event.key)&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.shiftKey){event.preventDefault();await clickAction(sortHeader);return;}
 // Native buttons must keep their activation default. The existing click
 // handler flushes inspector drafts before invoking their captured action.
 const nativeButtonActivation=event.target.closest?.('button')&&['Enter',' '].includes(event.key)&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.shiftKey;
 if(inspectorDrafts.size&&!isEditor(event.target)&&!nativeButtonActivation){event.preventDefault();if(!await flushInspectorDrafts())return;}
 if(ui.modal){if(event.key==='Tab'){const controls=[...overlays.querySelectorAll('button:not([disabled]),input,textarea,select,[tabindex="0"]')];const first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}}modalKey(event);return;}
 const ctrl=event.ctrlKey||event.metaKey,shortcut=eventShortcut(event);
 if(ui.view==='capture'){
  const captureSession=ui.captureSession,arrowStep=CAPTURE_ARROWS[event.key];
  if(captureSession&&!arrowStep&&!['Shift','Alt','Control','Meta'].includes(event.key))captureSession.keyNudge=false;
  if(event.key==='Shift'&&captureSession&&pointer?.type?.startsWith('capture-crop-')&&pointer.last){captureSession.magnifier={...pointer.last};scheduleCaptureDraw();}
  if(arrowStep&&captureSession&&!ctrl&&!pointer&&!isEditor(event.target)&&['crop','select','none'].includes(captureSession.tool)&&captureCrop(captureSession)){event.preventDefault();nudgeCaptureCrop(captureSession,arrowStep,event);return;}
  if(event.key==='Escape'){event.preventDefault();await cancelCaptureSession();return;}
  if(event.key==='Enter'&&!event.altKey&&!event.shiftKey){event.preventDefault();await commitCaptureSession();return;}
  // Ctrl+C = Enter (kaydet, panoya kopyala, kapat); metin notu yazarken normal kopyalama kalsın
  if(ctrl&&!event.altKey&&!event.shiftKey&&event.key.toLowerCase()==='c'&&!isEditor(event.target)){event.preventDefault();await commitCaptureSession();return;}
  const typingText=event.target instanceof HTMLElement&&(event.target.matches('textarea,input:not([type="range"]):not([type="color"]):not([type="checkbox"]):not([type="radio"])')||event.target.isContentEditable);
  if(ctrl&&!event.altKey&&!typingText){
   const outputKey=event.key.toLowerCase(),shifted=event.shiftKey;
   if((outputKey==='g'||event.code==='KeyG')&&!shifted){event.preventDefault();await captureGoogleLens();return;}
  }
  if(ctrl&&!event.altKey&&!isEditor(event.target)){
   const outputKey=event.key.toLowerCase(),shifted=event.shiftKey;
   const outputAction=outputKey==='s'?(shifted?'saveAs':'save'):outputKey==='c'&&shifted?'copyLocation':outputKey==='p'&&!shifted?'print':null;
   if(outputAction){event.preventDefault();await captureOutput(outputAction);return;}
   if(outputKey==='e'&&!shifted){event.preventDefault();captureOutputMenu();return;}
  }
  if(ctrl&&event.key.toLowerCase()==='z'){event.preventDefault();stepCaptureHistory(event.shiftKey);return;}
  if(ctrl&&!event.shiftKey&&event.key.toLowerCase()==='y'){event.preventDefault();stepCaptureHistory(true);return;}
  if(ctrl&&['=','+'].includes(event.key)){event.preventDefault();setCaptureZoom((ui.captureSession?.zoom||1)*1.25);return;}
  if(ctrl&&event.key==='-'){event.preventDefault();setCaptureZoom((ui.captureSession?.zoom||1)/1.25);return;}
  if(ctrl&&event.key==='0'){event.preventDefault();if(ui.captureSession){ui.captureSession.pan={x:0,y:0};setCaptureZoom(1);}return;}
  if(event.code==='Space'&&!ctrl&&!event.altKey&&!event.shiftKey){event.preventDefault();ui.spacePan=true;return;}
  // Delete/Backspace remove the selected annotation (undoable); with nothing selected they do nothing.
  if(['Backspace','Delete'].includes(event.key)&&!ctrl&&!event.altKey&&!event.shiftKey&&!isEditor(event.target)&&ui.captureSession?.doc.selected!=null){event.preventDefault();if(annotationEngine.deleteSelected(ui.captureSession.doc))render();return;}
  if(!ctrl&&!event.altKey&&ui.captureSession&&!isEditor(event.target)){
   const keyMap={c:'crop',v:'select',b:'pen',h:'marker',r:'rectangle',o:'ellipse',a:'arrow',d:'line',t:'text',n:'number',u:'blur',p:'pixelate'};
   const nextTool=keyMap[event.key.toLowerCase()];
   if(nextTool){event.preventDefault();ui.captureSession.tool=nextTool;render();return;}
  }
  return;
 }
 if(ui.view==='library'&&!ui.preview){const navigation=resolveShortcut(shortcut),canLeaveEditor=!isEditor(event.target)||ctrl||event.altKey||/^F\d{1,2}$/.test(event.key);if(canLeaveEditor&&['librarySearch','focusNextPane','focusPreviousPane','newNote','newFolder'].includes(navigation)){event.preventDefault();if(await flushInspectorDrafts())await perform(navigation);return;}}
 if(ui.editingText){const action=resolveShortcut(shortcut,'textEditing');if(event.key==='Escape'){event.preventDefault();await finishText();}else if(action==='finishEditing'){event.preventDefault();await finishText();}else if(ctrl&&['pin','pinnedOnly','actions'].includes(action)){event.preventDefault();if(await flushTextPreviewDraft())await perform(action);}return;}
 if(ui.videoTrim){if(event.key==='Escape'){event.preventDefault();await cancelVideoTrim();return;}if(event.key==='Enter'&&!event.altKey&&!event.shiftKey){event.preventDefault();await saveVideoTrim();return;}if(!isEditor(event.target)){const trimAction=resolveShortcut(shortcut,'imagePreview');if(trimAction==='markup'){event.preventDefault();await cancelVideoTrim();return;}if(!['pin','name','folder','tag','actions'].includes(trimAction))return;}}
 if(isEditor(event.target)){
  if(resolveShortcut(shortcut)==='actions'&&ctrl){event.preventDefault();await perform('actions');return;}
  if(event.key==='Escape'&&ui.view==='library'&&event.target.tagName!=='SELECT'){event.preventDefault();if(!await flushInspectorDrafts())return;event.target.blur?.();ui.searchEditing=false;reconcileLibraryFocus();render();focusLibraryResults();return;}
  if(event.key==='Escape'&&event.target.id==='search-input'){event.preventDefault();ui.search='';ui.searchOpen=false;focusFirst();render();return;}
  if(event.target.id==='search-input'&&['Enter','ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();event.target.blur();ui.searchEditing=false;focusFirst();render();focusLibraryResults();return;}
  return;
 }
 if(ctrl&&!event.altKey&&!event.shiftKey&&(event.key.toLowerCase()==='g'||event.code==='KeyG')){
  const targetId=ui.preview||ui.focus||selectedIds()[0];
  const targetItem=targetId?item(targetId):null;
  if(targetItem?.kind==='image'&&!recording(targetItem)){event.preventDefault();await command('googleLens',{id:targetItem.id});return;}
 }
 if(ui.view==='library'&&!ui.preview&&event.target.closest?.('button')&&['Enter',' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)&&!ctrl&&!event.altKey&&!event.shiftKey){await libraryControlKey(event);return;}
 if(ui.view==='library'&&ui.preview&&event.target.closest?.('button')&&['Enter',' ','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)&&!ctrl&&!event.altKey&&!event.shiftKey)return;
 if(ui.editor){
  if(ctrl&&event.key.toLowerCase()==='z'){event.preventDefault();imageUndo(event.shiftKey);return;}
  if(ctrl&&!event.shiftKey&&event.key.toLowerCase()==='y'){event.preventDefault();imageUndo(true);return;}
  if(ctrl&&event.key.toLowerCase()==='s'){event.preventDefault();await saveImage(false);return;}
  if(event.code==='Space'&&!ctrl&&!event.altKey&&!event.shiftKey){event.preventDefault();ui.spacePan=true;return;}
  if(event.key==='Escape'){event.preventDefault();if(ui.editor.tool==='crop')cancelImageCrop();else await saveImage(true);return;}
  if(event.key==='Enter'&&(!event.altKey&&!event.shiftKey)){event.preventDefault();if(ui.editor.tool==='crop')await applyImageCrop();else if(ctrl)await saveImage(true);return;}
  if(['Backspace','Delete'].includes(event.key)&&!ctrl&&!event.altKey&&!event.shiftKey){event.preventDefault();await perform('delete-annotation');return;}
  const editingAction=resolveShortcut(shortcut,'imageMarkup');
  if(editingAction&&Object.hasOwn(MARKUP_TOOLS,editingAction)){event.preventDefault();ui.editor.tool=MARKUP_TOOLS[editingAction];renderOverlay();return;}
 }
 if(ui.preview&&!ui.editor&&item(ui.preview)?.kind==='image'&&ctrl&&!event.altKey&&event.key.toLowerCase()==='z'){event.preventDefault();await undoImagePreview(event.shiftKey);return;}
 if(ui.preview&&item(ui.preview)?.kind==='image'&&!recording(item(ui.preview))&&ctrl&&!event.altKey){
  if(['=','+'].includes(event.key)){event.preventDefault();await perform('zoom-in');return;}
  if(event.key==='-'){event.preventDefault();await perform('zoom-out');return;}
  if(event.key==='0'){event.preventDefault();await perform('reset-zoom');return;}
 }
 const context=shortcutContext();let action=resolveShortcut(shortcut,context);
 // macOS routes a markup key to image-preview browsing only after its canvas
 // tools have declined it; the same order keeps custom tool keys authoritative.
 if(!action&&ui.editor){action=resolveShortcut(shortcut,'imagePreview');if(OUTPUT_KEYS.includes(action))action=null;}
 if(!action)return;
 event.preventDefault();
 if(action==='trash'&&ui.view==='library'){await trashLibrarySelection();return;}
 if(action==='copy'){await copySelection(event.key==='Enter'&&!ctrl&&!event.altKey&&!event.shiftKey?ui.view==='library':true);return;}
 await perform(action);
});
const CAPTURE_ARROWS={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
// Plain arrows move the crop 10 px, Shift 1 px; Alt resizes the right/bottom edge by the same steps.
// Consecutive arrow presses share one history entry (session.keyNudge), cleared by any other action.
function nudgeCaptureCrop(session,[ux,uy],event){
 const doc=session.doc,crop=doc.crop,width=session.base?.naturalWidth||session.width,height=session.base?.naturalHeight||session.height,step=event.shiftKey?1:10;
 let next;
 if(event.altKey)next={...crop,width:Math.max(8,Math.min(width-crop.x,crop.width+ux*step)),height:Math.max(8,Math.min(height-crop.y,crop.height+uy*step))};
 else next={...crop,x:Math.max(0,Math.min(width-crop.width,crop.x+ux*step)),y:Math.max(0,Math.min(height-crop.height,crop.y+uy*step))};
 if(next.x===crop.x&&next.y===crop.y&&next.width===crop.width&&next.height===crop.height)return;
 if(!session.keyNudge){annotationEngine.checkpoint(doc);session.keyNudge=true;}
 doc.crop=next;
 render();
}
function finishPointerGesture(){if(ui.captureSession&&ui.captureSession.magnifier)ui.captureSession.magnifier=null;const redraw=!!(pointer&&ui.editor),capture=!!(ui.captureSession&&pointer?.type?.startsWith('capture-')&&pointer.type!=='capture-pan');if(pointer?.type==='annotation')annotationEngine.endTool(ui.editor?.doc,pointer.gesture);if(pointer?.type==='capture-annotation')annotationEngine.endTool(ui.captureSession?.doc,pointer.gesture);pointer=null;if(redraw)renderOverlay();if(capture)render();}
document.addEventListener('keyup',event=>{if(event.code==='Space'){ui.spacePan=false;finishPointerGesture();}if(event.key==='Shift'&&ui.captureSession?.magnifier){ui.captureSession.magnifier=null;scheduleCaptureDraw();}});
async function clickAction(target){const action=target.dataset.action;
 if(action==='mini-paste'){const id=target.dataset.id||target.closest?.('.mini-item')?.dataset?.id;if(id)await command('paste',{ids:[id]});return;}
 if(action==='mini-copy'){const id=target.dataset.id;if(id){await command('copy',{ids:[id]});toast(t('Copied'));}return;}
 if(action==='mini-pin'){const id=target.dataset.id;if(id)await command('pin',{ids:[id]});return;}
 if(action==='mini-trash'){const id=target.dataset.id;if(id)await command('trash',{ids:[id]});return;}
 if(action==='mini-filter'){switchMiniFilter(target.dataset.filter);return;}
 if(action==='mini-clear-search'){ui.miniSearch='';render();document.getElementById('mini-search-input')?.focus();return;}
 if(action==='output-extract-text'){const id=ui.preview||ui.focus;if(outputItem(id))await runOutput('extractText',id);return;}
 if(action==='output-menu'){const id=ui.preview||ui.focus;if(outputItem(id)){const box=target.getBoundingClientRect?.();await openOutputMenu(id,box?{x:box.right,y:box.bottom}:outputAnchor(id));}return;}
 if(action==='output-run'){const menu=ui.outputMenu;if(!menu)return;closeOutputMenu();await menu.run(target.dataset.output,menu.id,{app:target.dataset.app||undefined,language:target.dataset.language||undefined});return;}
 if(action==='video-trim-save'){await saveVideoTrim();return;}if(action==='video-trim-cancel'){await cancelVideoTrim();return;}

 if(action==='sort-column'){if(!await flushPreview())return;const column=target.dataset.column;if(column==='title')ui.sort=ui.sort==='title'?'titleDescending':'title';else if(column==='created')ui.sort=ui.sort==='newest'?'oldest':'newest';else return;reconcileLibraryFocus();render();revealFocused();document.querySelector('[data-action="sort-column"][data-column="'+column+'"]')?.focus();return;}
 if(action==='clear-history'){await perform('clear-history');return;}
 if(action==='close-modal'){closeModal();return;}if(action==='confirm-modal'){await confirmModal();return;}
 if(action==='execute-command'){const chosen=actionCommands().find(value=>value.id===target.dataset.command);if(chosen&&!chosen.disabled){const ids=ui.modal?.contextIds,focus=ui.modal?.contextFocus;closeModal();await perform(chosen.id,ids,focus);}return;}
 if(action==='add-to-folder'){startFolder(selectedIds(),{pinning:false});return;}
 if(action==='choose-folder'){const modal=ui.modal;if(!modal)return;const folderId=target.dataset.folder;if(!folderId&&modal.pinning===false)return;const result=await command(folderId?'folder':'pin',folderId?{ids:modal.ids,folderId,...(modal.pinning===false?{pinning:false}:{rememberRecent:true})}:{ids:modal.ids,value:true});if(result)closeModal(modal);return;}
 if(action==='new-folder-in-picker'){const back=ui.modal;openModal({type:'new-folder',title:'New folder',value:'',returnTo:back});return;}
 if(action==='pick-tag'){const modal=ui.modal;const tags=(modal.value||'').split(',').map(value=>value.trim()).filter(Boolean);if(!tags.includes(target.dataset.tag))tags.push(target.dataset.tag);modal.value=tags.join(', ');renderOverlay();document.getElementById('tags-input')?.focus();return;}
 if(action==='card-pin'){await command('pin',{ids:[target.dataset.id]});return;}if(action==='card-remove'){await takeDown([target.dataset.id],{keepFocus:true});return;}
 if(action==='activate-shelf'){ui.active=target.dataset.kind;select(rowItems(ui.active)[0]);render();return;}
 if(action==='pinned-kind'){const kind=target.dataset.kind;ui.active=kind;ui.pinned[kind]=!ui.pinned[kind];select(rowItems(kind)[0]);render();return;}
 if(action==='page-back'||action==='page-next'){ui.active=target.dataset.kind;ui.pages[ui.active]=Math.max(0,(ui.pages[ui.active]||0)+(action==='page-next'?1:-1));select(rowItems(ui.active)[ui.pages[ui.active]*shelfPageSize()]);render();return;}
 if(action==='close-search'){ui.search='';ui.searchOpen=false;focusFirst();render();return;}
 if(action==='scope'){ui.scope=target.dataset.scope;ui.search='';focusFirst();render();return;}
 if(action==='folder-scope'){ui.scope='folder';ui.folder=target.dataset.folder;ui.search='';focusFirst();render();return;}
 if(action==='tag-scope'){ui.scope='tag';ui.tag=target.dataset.tag;ui.search='';focusFirst();render();return;}
 if(['windowMinimize','windowMaximize','windowClose'].includes(action)){if(action==='windowClose'&&ui.view==='capture'){await cancelCaptureSession();return;}if(await flushPreview())await command(action);return;}
 if(action==='toggle-sidebar'){await setLibraryLayout({sidebarVisible:!ui.sidebarVisible});return;}
 if(action==='toggle-inspector'){await setLibraryLayout({inspectorVisible:!ui.inspectorVisible});return;}
 if(action==='toggle-filters'){ui.filtersOpen=!ui.filtersOpen;render();return;}
 if(action==='toggle-selection'){ui.selecting=!ui.selecting;render();return;}
 if(action==='cycle-theme'){const order=['soft','edna','neutral','catppuccin','rosepine'],labels={soft:'Omarchy Gold & Night',edna:'Edna Dark',neutral:'Omarchy Nord & Emerald',catppuccin:'Omarchy Catppuccin Mocha',rosepine:'Omarchy Rosé Pine & Mars'},nextTheme=order[(order.indexOf(state.settings.theme||'soft')+1)%order.length];await command('setSettings',{patch:{theme:nextTheme}});toast(t(labels[nextTheme]||nextTheme));return;}
 if(action==='card-copy'){select(item(target.dataset.id));await copySelection(true);return;}
 if(action==='view-mode'){await setLibraryLayout({list:!ui.list});return;}
 if(action==='clear-filters'){ui.search='';ui.type='all';ui.days=0;ui.domain='';ui.filterTags=[];ui.searchMode='all';ui.favoritesOnly=false;focusFirst();render();return;}
 if(action==='settings-tab'){ui.settingsTab=target.dataset.tab;render();return;}
 if(action==='disable-global'){await command('setSettings',{patch:{shortcuts:{[target.dataset.keyAction]:''}}});return;}
 if(action==='record-global'||action==='record-local'){openModal({type:'record',action:target.dataset.keyAction,global:action==='record-global',key:action==='record-global'?state.settings.shortcuts[target.dataset.keyAction]:hotkey(target.dataset.keyAction)});return;}
 if(action==='reset-local-shortcuts'){await command('setSettings',{patch:{localShortcuts:Object.fromEntries(Object.keys(state.settings.localShortcuts||{}).map(action=>[action,null]))}});return;}
 if(action==='retry-cleanup'){if(ui.cleanupBusy)return;ui.cleanupBusy=true;render();try{await command('cleanup',{});}finally{ui.cleanupBusy=false;render();}return;}
 if(action==='choose-watch-folder'){await command('chooseWatchFolder');return;}
 if(action==='remove-watch-folder'){const index=state.settings.watchFolders.indexOf(target.dataset.path);if(index>=0)await command('unwatchFolder',{index});return;}
 if(action==='save-inspector-draft'){await flushInspectorDrafts();return;}
 if(action==='save-detail-name'){const id=selectedIds()[0],name=document.getElementById('detail-name')?.value;if(id&&name!=null)await command('name',{ids:[id],name});return;}
 if(action==='save-detail-text'){const id=selectedIds()[0],text=document.getElementById('detail-text')?.value;if(id&&text!=null)await command('editText',{id,text});return;}
 if(action==='save-detail-note'){const id=selectedIds()[0],note=document.getElementById('detail-note')?.value;if(id&&note!=null)await command('note',{id,note});return;}
 if(action==='remove-item-folder'){await command('unassign',{id:target.dataset.id,folderId:target.dataset.folder});return;}
 if(action==='remove-item-tag'){await command('removeTag',{id:target.dataset.id,tag:target.dataset.tag});return;}
 if(action==='reset-crop'){if(ui.editor){clearEditorMarkup({annotations:false,crop:true});renderOverlay();}return;}
 if(action==='clear-annotations'){if(ui.editor){clearEditorMarkup();renderOverlay();}return;}

 if(action==='folder-menu'){const id=target.dataset.folder;if(state.folders.some(folder=>folder.id===id))openModal({type:'folder-actions',folderId:id,index:0});return;}
 if(['rename-folder','new-subfolder','remove-folder'].includes(action)){openFolderAction(action,target.dataset.folder);return;}
 if(action==='tag-menu'){const tag=target.dataset.tag;if(state.items.some(value=>value.tags?.includes(tag)))openModal({type:'tag-actions',tag,index:0});return;}
 if(['rename-tag','remove-global-tag'].includes(action)){openTagAction(action,target.dataset.tag);return;}
 if(action==='image-tool'){if(ui.editor){if(target.dataset.tool==='crop')await beginImageEdit('crop');else{ui.editor.tool=target.dataset.tool;renderOverlay();}}return;}
 if(action==='image-undo'){imageUndo();return;}if(action==='image-redo'){imageUndo(true);return;}if(action==='save-image'){if(ui.editor?.tool==='crop')await applyImageCrop();else await saveImage(true);return;}
 if(action==='reset-image-edits'){if(ui.editor)clearEditorMarkup({crop:true});return;}
 if(action==='capture-tool'){if(ui.captureSession){ui.captureSession.tool=target.dataset.tool||'crop';render();}return;}
 if(action==='capture-fullscreen'){if(ui.captureSession){annotationEngine.checkpoint(ui.captureSession.doc);ui.captureSession.doc.crop=null;render();}return;}
 if(action==='capture-zoom-in'){setCaptureZoom((ui.captureSession?.zoom||1)*1.25);return;}
 if(action==='capture-zoom-out'){setCaptureZoom((ui.captureSession?.zoom||1)/1.25);return;}
 if(action==='capture-zoom-reset'){if(ui.captureSession){ui.captureSession.pan={x:0,y:0};setCaptureZoom(1);}return;}
 if(action==='capture-undo'){stepCaptureHistory();return;}
 if(action==='capture-redo'){stepCaptureHistory(true);return;}
 if(action==='commit-capture'){await commitCaptureSession();return;}
 if(action==='capture-output'){await captureOutput(target.dataset.output);return;}
 if(action==='capture-output-menu'){captureOutputMenu();return;}
 if(action==='capture-lens'){await captureGoogleLens();return;}
 if(action==='google-lens'){const id=target.dataset.id||selectedIds()[0];if(id)await command('googleLens',{id});return;}
 if(action==='open-update-release'){await command('openUpdateRelease');return;}
 if(action==='cancel-capture'){await cancelCaptureSession();return;}
 await perform(action);
}
let cardHoldTimer=null,cardHoldTarget=null,cardHoldStart=null,suppressNextCardClick=false;
function clearCardHold(){if(cardHoldTimer){clearTimeout(cardHoldTimer);cardHoldTimer=null;}if(cardHoldTarget){cardHoldTarget.classList.remove('pressing');cardHoldTarget=null;}cardHoldStart=null;}
function capturePointerDown(event){
 const session=ui.captureSession;if(!session||event.button>0)return;
 session.keyNudge=false;
 const point=captureCanvasPoint(event),doc=session.doc;
 event.currentTarget?.setPointerCapture?.(event.pointerId);
 if(ui.spacePan){pointer={type:'capture-pan',x:event.clientX,y:event.clientY,pan:{...(session.pan||{x:0,y:0})}};return;}
 if(session.tool==='text'){openModal({type:'annotation',title:'Text annotation',label:'Text',value:'',multiline:true,x:point.x,y:point.y});return;}
 if(session.tool==='crop'){
  const canvas=document.getElementById('capture-canvas'),scale=(session.base?.naturalWidth||session.width)/Math.max(1,canvas?.getBoundingClientRect().width||session.width),threshold=14*scale;
  // The second press of a double-click never starts or replaces a crop: it puts back the
  // crop from before the first press (which may have started a 1x1 one) for dblclick to test.
  const now=Date.now(),last=session.cropPress;
  if(event.detail>=2||(last&&now-last.time<500&&Math.hypot(point.x-last.point.x,point.y-last.point.y)<=4*scale)){
   if(last){doc.crop=last.before?clone(last.before):null;if(doc.history.length===last.depth+1)doc.history.pop();}
   pointer=null;drawCaptureCanvas();return;
  }
  session.cropPress={time:now,point,before:doc.crop?clone(doc.crop):null,depth:doc.history.length};
  // Crop is adapter-owned but lives in doc.crop, so this checkpoint lets undo/redo cover it.
  annotationEngine.checkpoint(doc);
  const crop=doc.crop;
  const edges=crop&&crop.width>=8&&crop.height>=8?cropEdges(point,crop,threshold):null;
  if(edges){pointer={type:'capture-crop-resize',start:point,last:point,before:clone(crop),edges};}
  else if(crop&&crop.width>=8&&crop.height>=8&&within(point,crop)){pointer={type:'capture-crop-move',start:point,last:point,before:clone(crop)};}
  else{doc.crop={x:point.x,y:point.y,width:1,height:1};pointer={type:'capture-crop-new',start:point,last:point};}
  session.magnifier=event.shiftKey?{...point}:null;
  drawCaptureCanvas();return;
 }
 const gesture=annotationEngine.beginTool(doc,session.tool,point,session.style,{shift:event.shiftKey});if(!gesture)return;
 pointer={type:'capture-annotation',gesture};
 drawCaptureCanvas();
}
function capturePointerMove(event){
 const session=ui.captureSession;if(!session||!pointer)return;
 if(pointer.type==='capture-pan'){session.pan={x:pointer.pan.x+event.clientX-pointer.x,y:pointer.pan.y+event.clientY-pointer.y};updateCaptureTransform();return;}
 const doc=session.doc,point=captureCanvasPoint(event);
 if(pointer.type==='capture-annotation'){annotationEngine.updateTool(doc,pointer.gesture,point,{shift:event.shiftKey});scheduleCaptureDraw();return;}
 const dx=point.x-pointer.start.x,dy=point.y-pointer.start.y;
 const width=session.base?.naturalWidth||session.width,height=session.base?.naturalHeight||session.height;
 if(pointer.type==='capture-crop-new'){doc.crop={x:Math.min(point.x,pointer.start.x),y:Math.min(point.y,pointer.start.y),width:Math.max(1,Math.abs(dx)),height:Math.max(1,Math.abs(dy))};}
 else if(pointer.type==='capture-crop-move'){const b=pointer.before;doc.crop={...b,x:Math.max(0,Math.min(width-b.width,b.x+dx)),y:Math.max(0,Math.min(height-b.height,b.y+dy))};}
 else if(pointer.type==='capture-crop-resize'){doc.crop=resizedCrop(pointer.before,pointer.edges,dx,dy,width,height);}
 pointer.last=point;session.magnifier=event.shiftKey?{...point}:null;
 scheduleCaptureDraw();
}
document.addEventListener('click',async event=>{if(ui.outputMenu&&event.target.closest?.('[data-action]')?.dataset?.action!=='output-run')closeOutputMenu();if(suppressNextCardClick){suppressNextCardClick=false;event.stopPropagation();return;}if(inspectorDrafts.size&&!await flushInspectorDrafts())return;if(event.target.classList?.contains('modal-backdrop')&&!ui.modal){void closePreview();return;}if(ui.view==='mini'&&event.target.classList?.contains('mini-backdrop')){void command('hide');return;}const miniItem=ui.view==='mini'?event.target.closest('.mini-item'):null;if(miniItem&&!event.target.closest('.mini-item-actions')&&!event.target.closest('button')){void command('paste',{ids:[miniItem.dataset.id]});return;}const target=event.target.closest('[data-action]');if(target){event.stopPropagation();void clickAction(target);return;}const card=event.target.closest('[data-item-id]');if(card){const value=item(card.dataset.itemId);const selectionOnly=event.shiftKey||event.ctrlKey||event.metaKey||ui.selecting;select(value,event.shiftKey,event.ctrlKey||event.metaKey||ui.selecting);render();if(ui.view==='shelves'&&!selectionOnly)void copySelection(true);return;}if(ui.view==='shelves'&&!event.target.closest('.search-hud,.search-summary,.shelf-head,.card,.dialog')&&!ui.preview&&!ui.modal){void perform('hide');}});
document.addEventListener('contextmenu',event=>{
 const card=ui.view!=='capture'&&!ui.modal&&event.target?.closest?.('[data-item-id]');
 if(card&&outputItem(card.dataset.itemId)){event.preventDefault();const value=item(card.dataset.itemId);if(!ui.preview&&!ui.selected.has(value.id)){select(value,false,false);render();}void openOutputMenu(value.id,{x:event.clientX,y:event.clientY});return;}
 if(ui.view!=='capture'||!ui.captureSession||ui.modal)return;
 if(event.target?.id!=='capture-canvas'&&!event.target?.closest?.('.capture-workspace'))return;
 event.preventDefault();
 const session=ui.captureSession;session.keyNudge=false;
 if(!session.doc.crop)return;
 annotationEngine.checkpoint(session.doc);session.doc.crop=null;render();
});
document.addEventListener('dblclick',event=>{clearCardHold();if(ui.view==='capture'&&ui.captureSession&&event.target?.id==='capture-canvas'){if(captureDoubleClickCommits(ui.captureSession,event))void commitCaptureSession();return;}const card=event.target.closest('[data-item-id]');if(card&&!event.target.closest('button')){void openPreview(card.dataset.itemId);return;}if(event.target.id==='markup-canvas'&&ui.editor?.tool==='select'&&ui.editor.doc.selected!=null){const annotation=ui.editor.doc.annotations[ui.editor.doc.selected];if(annotation?.type==='text')openModal({type:'annotation',title:'Text annotation',label:'Text',value:annotation.text,multiline:true,x:annotation.x,y:annotation.y,annotationIndex:ui.editor.doc.selected});}else if(event.target.closest('.image-stage')&&!ui.editor){ui.zoom=1;ui.pan={x:0,y:0};updateTransform();}});
document.addEventListener('input',async event=>{const target=event.target;if(target.dataset.videoTrim){updateVideoTrim(target);return;}if(['detail-name','detail-text','detail-note'].includes(target.id)){queueInspectorDraft({'detail-name':'name','detail-text':'text','detail-note':'note'}[target.id],target.value);return;}if(target.id==='mini-search-input'){const start=target.selectionStart;ui.miniSearch=target.value;ui.miniActiveId=null;render();const next=document.getElementById('mini-search-input');next?.focus();next?.setSelectionRange(start,start);return;}if(target.id==='search-input'){if(!await flushInspectorDrafts())return;}if(target.id==='search-input'){const start=target.selectionStart;ui.search=target.value;ui.selected.clear();ui.focus=null;render();const next=document.getElementById('search-input');next?.focus();next?.setSelectionRange(start,start);}
else if(target.id==='modal-query'){const start=target.selectionStart;ui.modal.query=target.value;ui.modal.index=0;renderOverlay();const field=document.getElementById('modal-query');field?.focus();field?.setSelectionRange(start,start);}
else if(target.id==='name-input')ui.modal.name=target.value;
else if(target.id==='tags-input')ui.modal.value=target.value;
else if(target.id==='simple-input')ui.modal.value=target.value;
else if(target.id==='text-editor')queueTextPreviewDraft(target.value);
else if(target.id==='shortcut-filter'){const start=target.selectionStart;ui.shortcutsQuery=target.value;render();const field=document.getElementById('shortcut-filter');field?.focus();field?.setSelectionRange(start,start);}
else if(target.id==='domain-filter'){ui.domain=target.value;const start=target.selectionStart;focusFirst();render();const field=document.getElementById('domain-filter');field?.focus();field?.setSelectionRange(start,start);}
else if(['ink-color','fill-color','font-color'].includes(markupControl(target)?.name))setMarkupStyle(markupControl(target),target);
});
document.addEventListener('change',async event=>{if(!await flushInspectorDrafts())return;const target=event.target;if(target.dataset.setting){const value=target.type==='checkbox'?target.checked:target.value;void command('setSettings',{patch:{[target.dataset.setting]:value}});}
else if(target.dataset.visibleKind){const kinds=visibleKinds();const next=target.checked?[...new Set([...kinds,target.dataset.visibleKind])]:kinds.filter(kind=>kind!==target.dataset.visibleKind);if(next.length)void command('setSettings',{patch:{visibleKinds:KINDS.filter(kind=>next.includes(kind))}});else{target.checked=true;toast('Keep at least one shelf visible.');}}
else if(target.id==='history-cleanup-kind'){if(target.value==='all'||KINDS.includes(target.value))ui.historyCleanupKind=target.value;render();}
else if(target.dataset.retention)void command('setSettings',{patch:{retentionDays:{[target.dataset.retention]:Number(target.value)}}});
else if(target.dataset.filterTag){ui.filterTags=target.checked?[...new Set([...ui.filterTags,target.dataset.filterTag])]:ui.filterTags.filter(tag=>tag!==target.dataset.filterTag);focusFirst();render();}
else if(target.id==='type-filter'){ui.type=target.value;focusFirst();render();}
else if(target.id==='search-mode-filter'){ui.searchMode=target.value;focusFirst();render();}
else if(target.id==='sort-filter'){if(!await flushPreview()){render();return;}ui.sort=target.value;reconcileLibraryFocus();render();revealFocused();}
else if(target.id==='date-filter'){ui.days=Number(target.value);focusFirst();render();}
else if(['ink-fill','text-size','ink-width','font-family','shadow','strength'].includes(markupControl(target)?.name))setMarkupStyle(markupControl(target),target);
else if(markupControl(target)?.name==='stamp-number')annotationEngine.setNextNumber(markupControl(target).surface.doc,target.value);
});
document.addEventListener('pointerdown',event=>{clearCardHold();if(event.target.id==='capture-canvas'){event.preventDefault();capturePointerDown(event);return;}const shelfImageCard=ui.view==='shelves'&&!ui.preview&&!ui.modal&&event.button===0&&!event.target.closest('button')?event.target.closest('.shelf .card.kind-image'):null;if(shelfImageCard){const id=shelfImageCard.dataset.itemId,value=item(id);if(value&&!recording(value)){cardHoldTarget=shelfImageCard;cardHoldStart={x:event.clientX,y:event.clientY};shelfImageCard.classList.add('pressing');cardHoldTimer=setTimeout(async()=>{clearCardHold();suppressNextCardClick=true;select(value);render();await openPreview(id);await beginImageEdit('pen');},450);}}const grip=event.target.closest('[data-list-column]');if(grip&&LIST_COLUMNS[grip.dataset.listColumn]){event.preventDefault();event.stopPropagation?.();const column=grip.dataset.listColumn;pointer={type:'list-resize',column,x:event.clientX,width:ui.listColumns[column]};grip.setPointerCapture?.(event.pointerId);return;}const divider=event.target.closest('[data-library-divider]');if(divider){event.preventDefault();const column=divider.dataset.libraryDivider;pointer={type:'library-resize',column,x:event.clientX,width:ui[column+'Width']};divider.setPointerCapture?.(event.pointerId);return;}if(event.target.id==='markup-canvas'){event.preventDefault();editorPointerDown(event);return;}if(event.target.closest('.image-stage')&&ui.zoom>1&&(!ui.editor||ui.spacePan)){event.preventDefault();pointer={type:'pan',x:event.clientX,y:event.clientY,pan:{...ui.pan}};document.querySelector('.image-stage')?.classList.add('panning');}});
document.addEventListener('pointermove',event=>{if(cardHoldStart&&Math.hypot(event.clientX-cardHoldStart.x,event.clientY-cardHoldStart.y)>6)clearCardHold();if(pointer?.type?.startsWith('capture-')){event.preventDefault();capturePointerMove(event);return;}if(pointer){event.preventDefault();editorPointerMove(event);}});
document.addEventListener('pointerup',()=>{clearCardHold();if(pointer?.type==='list-resize')void setLibraryLayout({listColumns:{...ui.listColumns}});if(pointer?.type==='library-resize'){const column=pointer.column;void setLibraryLayout({[column+'Width']:ui[column+'Width']});}finishPointerGesture();document.querySelector('.image-stage')?.classList.remove('panning');});
document.addEventListener('pointercancel',()=>{clearCardHold();if(pointer?.type==='list-resize'){resizeListColumn(pointer.column,pointer.width);render();}finishPointerGesture();});
document.addEventListener('wheel',event=>{if(ui.view==='capture'&&ui.captureSession&&event.target.closest('.capture-stage')){event.preventDefault();if(event.shiftKey){ui.captureSession.pan.x-=event.deltaY;ui.captureSession.pan.y-=event.deltaX;updateCaptureTransform();}else{setCaptureZoom((ui.captureSession.zoom||1)*(event.deltaY<0?1.15:1/1.15));}return;}if(!ui.preview||item(ui.preview)?.kind!=='image'||recording(item(ui.preview))||!event.target.closest('.image-stage'))return;event.preventDefault();if(event.shiftKey){ui.pan.x-=event.deltaY;ui.pan.y-=event.deltaX;}else{ui.zoom=Math.min(4,Math.max(0.5,ui.zoom*(event.deltaY<0?1.13:1/1.13)));if(Math.abs(ui.zoom-1)<0.03){ui.zoom=1;ui.pan={x:0,y:0};}}updateTransform();},{passive:false});
const libraryDragType='application/x-clipboardline-ids';let libraryDragIDs=null,folderDropTarget=null,libraryRenderDeferred=false;
function clearFolderDropTarget(){folderDropTarget?.classList.remove('folder-drop-target');folderDropTarget=null;}
function clearLibraryDrag({flush=true}={}){const deferred=libraryRenderDeferred;libraryDragIDs=null;libraryRenderDeferred=false;clearFolderDropTarget();if(flush&&deferred)render();return deferred;}
// Chromium owns the actual pointer drag. Replacing its source/sidebar nodes
// during an indexing packet can cancel the drop before our handler receives it.
// Accept the latest state now, defer this DOM render only while the same valid
// internal Library selection is being dragged, and flush after the gesture.
function preserveLibraryDrag(){
 if(!libraryDragIDs?.length)return false;
 const targetID=folderDropTarget?.querySelector('[data-action="folder-scope"]')?.dataset.folder;
 if(ui.view!=='library'||state.windowVisible===false||ui.preview||ui.modal||ui.selected.size!==libraryDragIDs.length||libraryDragIDs.some(id=>!ui.selected.has(id)||!item(id)||item(id).trashedAt)||(targetID&&!state.folders.some(folder=>folder.id===targetID))){clearLibraryDrag({flush:false});return false;}
 libraryRenderDeferred=true;return true;
}
function libraryDropFolder(event){if(ui.view!=='library'||!libraryDragIDs?.length||!Array.from(event.dataTransfer?.types||[]).includes(libraryDragType))return null;const row=event.target.closest('.folder-row'),button=event.target.closest('[data-action="folder-scope"]')||row?.querySelector('[data-action="folder-scope"]');return button&&state.folders.some(folder=>folder.id===button.dataset.folder)?{id:button.dataset.folder,row:row||button}:null;}
document.addEventListener('dragstart',event=>{
 const deferred=clearLibraryDrag({flush:false}),card=event.target.closest('[data-item-id]');
 if(!card){if(deferred)render();return;}
 const value=item(card.dataset.itemId);if(!value||value.trashedAt){event.preventDefault();if(deferred)render();return;}
 if(!ui.selected.has(value.id))select(value);
 const values=selectedIds().map(item).filter(value=>value&&!value.trashedAt),ids=values.map(value=>value.id);
 if(!ids.length){event.preventDefault();if(deferred)render();return;}
 if(typeof card?.addEventListener==='function'){
  const onCardDragEnd=ev=>{try{card.removeEventListener('dragend',onCardDragEnd);}catch{}document.body?.classList?.remove?.('dragging-out');clearLibraryDrag();const completed=Boolean(ev?.dataTransfer&&ev.dataTransfer.dropEffect!=='none');if(ui.view==='shelves')void command('dragEndOverlay',{completed});};
  card.addEventListener('dragend',onCardDragEnd);
 }
 const text=values.filter(value=>value.kind!=='image').map(value=>value.kind==='link'?value.url:value.text).join('\n\n');
 event.dataTransfer.effectAllowed='copy';
 if(text)try{event.dataTransfer.setData('text/plain',text);}catch{}
 event.dataTransfer.setData(libraryDragType,JSON.stringify(ids));
 const hasImage=values.some(value=>value.kind==='image');
 if(ui.view==='library'&&!event.altKey){
  libraryDragIDs=ids;libraryRenderDeferred=deferred;
 }else if(hasImage||event.altKey){
  event.preventDefault();
  if(deferred)render();
  if(ui.view==='shelves')document.body?.classList?.add?.('dragging-out');
  void command('startDrag',{ids}).then(result=>{if(!result)toast(t('Use Copy or Export to transfer these items.'));}).finally(()=>{document.body?.classList?.remove?.('dragging-out');});
 }else{
  const links=values.filter(value=>value.kind==='link').map(value=>value.url);
  if(links.length)try{event.dataTransfer.setData('text/uri-list',links.join('\r\n'));}catch{}
  if(ui.view==='shelves'){
   document.body?.classList?.add?.('dragging-out');
   void command('dragStartOverlay');
  }
 }
});
document.addEventListener('dragover',event=>{const folder=libraryDropFolder(event);if(!folder){clearFolderDropTarget();return;}event.preventDefault();event.dataTransfer.dropEffect='copy';if(folderDropTarget!==folder.row){clearFolderDropTarget();folderDropTarget=folder.row;folderDropTarget.classList.add('folder-drop-target');}});
document.addEventListener('dragleave',event=>{if(folderDropTarget&&!folderDropTarget.contains(event.relatedTarget))clearFolderDropTarget();});
document.addEventListener('drop',async event=>{
 const folder=libraryDropFolder(event),captured=libraryDragIDs;
 if(!folder){clearLibraryDrag();return;}
 event.preventDefault();event.stopPropagation();const deferred=clearLibraryDrag({flush:false});
 try{
  let ids;try{const raw=event.dataTransfer.getData(libraryDragType);if(raw.length>50000)return;ids=JSON.parse(raw);}catch{return;}
  if(!Array.isArray(ids)||ids.length!==captured.length||ids.length>1000||ids.some((id,index)=>id!==captured[index]||!item(id)||item(id).trashedAt)||!await flushInspectorDrafts()||ui.view!=='library'||state.windowVisible===false||ids.some(id=>!item(id)||item(id).trashedAt)||!state.folders.some(value=>value.id===folder.id))return;
  await command('folder',{ids,folderId:folder.id,pinning:false});
 }finally{if(deferred)render();}
});
document.addEventListener('dragend',event=>{
 document.body?.classList?.remove?.('dragging-out');
 clearLibraryDrag();
 const completed=Boolean(event.dataTransfer&&event.dataTransfer.dropEffect!=='none');
 if(ui.view==='shelves')void command('dragEndOverlay',{completed});
});
window.addEventListener('blur',clearLibraryDrag);
window.addEventListener('resize',()=>{if(ui.view==='shelves'&&!dirtyPreview()){const current=item(ui.focus);if(current)select(current);render();}});
window.addEventListener('blur',()=>{if(ui.modal?.type==='record')closeModal();ui.spacePan=false;finishPointerGesture();});
if(!api){root.innerHTML='<main class="loading"><h1>RavenBoard</h1><p>The secure desktop connection is unavailable. Open this interface through the installed application.</p></main>';root.setAttribute('aria-busy','false');return;}
if(api.subscribeMotion&&window.clipboardLineShelfMotion){const motion=new window.clipboardLineShelfMotion.ShelfMotion({body:document.body,computed:node=>getComputedStyle(node),height:()=>innerHeight,motion:matchMedia('(prefers-reduced-motion: reduce)')});api.subscribeMotion(value=>motion.run(value));}
api.subscribe(next=>{nativeStateRevision++;const message=next.message;if(message&&message!==state.message)toast(localizedMessage(message));applyState(next);});
const initialStateRevision=nativeStateRevision;
api.state().then(next=>{if(initialStateRevision===nativeStateRevision||!receivedLibraryState)applyState(next,{initial:true});}).catch(error=>{root.innerHTML=`<main class="loading"><h1>RavenBoard</h1><p>${esc(error.message)}</p></main>`;});
})();
