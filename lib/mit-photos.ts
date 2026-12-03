// Photos from Part II at MIT (web-sized copies in public/media/2026-mit/; full-size originals stay
// local in public/images/2026MIT/ and are not published).
import type { Photo } from "./eji-photos";

const p = (n: string, alt: string): Photo => ({ src: `/media/2026-mit/${n}.jpg`, alt });

export const mitWelcome: Photo[] = [
  p("001", "Dr. Janet Moses and a guest holding copies of the Bob Moses Legacy Conference book"),
  p("002", "Two young attendees holding the conference book"),
  p("009", "A speaker welcoming the room from the podium beneath a portrait of Bob Moses"),
  p("010", "A speaker at the podium in front of the Bob Moses portrait"),
  p("011", "A speaker addressing the room from the podium"),
  p("012", "A speaker gesturing as he talks"),
  p("014", "A speaker at the podium, with the Bob Moses portrait below"),
  p("015", "A speaker talking into the microphone"),
  p("016", "A speaker raising a finger to make a point"),
  p("017", "A speaker greeting an attendee after his talk"),
  p("092", "Dr. Janet Moses in conversation with a speaker"),
];

export const mitMacArthur: Photo[] = [
  p("021", "Three men seated on stage for the MacArthur Conversation"),
  p("093", "The MacArthur Conversation seen from the audience"),
  p("018", "A panelist gesturing as he speaks"),
  p("019", "A panelist laughing during the conversation"),
  p("020", "A panelist speaking with an open gesture"),
  p("022", "A panelist smiling with his arms crossed"),
  p("023", "Two panelists in animated conversation"),
  p("024", "A panelist speaking with a hand on his chest"),
  p("025", "A panelist laughing with his hand raised"),
  p("026", "A panelist listening thoughtfully"),
  p("027", "A panelist listening with his hand at his chin"),
  p("028", "A panelist pointing upward as he makes a point"),
  p("029", "Two panelists in conversation on stage"),
  p("030", "A panelist speaking animatedly"),
  p("031", "A panelist raising his hands as he tells a story"),
  p("032", "A panelist raising both arms mid-story"),
  p("033", "A panelist gesturing with open hands"),
  p("034", "Two panelists listening to each other"),
  p("035", "A panelist smiling as he reflects"),
  p("036", "A panelist listening with folded hands"),
  p("041", "Two speakers talking after the conversation"),
  p("040", "Two speakers embracing after the conversation"),
  p("039", "Three speakers posing and pointing at one another in front of the conference banner"),
  p("042", "Dr. Janet Moses posing with three speakers in front of the conference banner"),
];

export const mitFireside: Photo[] = [
  p("062", "Dr. Janet Moses with the afternoon panelists and guests"),
  p("098", "Three women smiling together after the conversation"),
  p("053", "A panelist in a light blue blazer listening"),
  p("054", "A moderator asking a question as a panelist smiles"),
  p("055", "A panelist speaking and gesturing"),
  p("056", "A panelist seated on stage"),
  p("057", "A moderator speaking into the microphone"),
  p("058", "A panelist speaking during the conversation"),
  p("060", "A panelist leaning in as she speaks"),
  p("059", "Two attendees listening in the audience"),
  p("061", "Dr. Janet Moses with an attendee"),
];

export const mitBreakouts: Photo[] = [
  p("068", "A facilitator writing on a chalkboard: What does it mean to raise a moral voice against mass incarceration?"),
  p("071", "A facilitator speaking in front of a chalkboard of notes"),
  p("063", "A participant speaking in a breakout group"),
  p("064", "A participant sharing her thoughts in a breakout session"),
  p("065", "Two participants in a breakout discussion"),
  p("066", "Participants in conversation during a breakout group"),
  p("067", "Participants sharing ideas in a breakout group"),
  p("069", "A student speaking in a breakout session"),
  p("070", "A participant sharing her thoughts"),
  p("072", "A participant listening in a breakout group"),
  p("073", "Participants talking between sessions"),
  p("074", "Two attendees shaking hands"),
  p("075", "Two attendees in conversation in the auditorium"),
];

export const mitClosing: Photo[] = [
  p("080", "Dr. Janet Moses giving the closing remarks"),
  p("081", "Dr. Janet Moses at the podium"),
  p("094", "Dr. Janet Moses at the podium, with the Bob Moses portrait below"),
  p("083", "Dr. Janet Moses at the podium with a student"),
  p("086", "Dr. Janet Moses with an attendee"),
  p("087", "Dr. Janet Moses with three attendees in front of the Remaking America slide"),
  p("088", "Dr. Janet Moses and three guests posing together"),
  p("085", "An attendee taking a selfie with Dr. Janet Moses"),
  p("095", "Dr. Janet Moses with a guest"),
  p("076", "Attendees in front of the closing remarks slide"),
  p("078", "Two attendees in front of the Bob Moses portrait"),
];

export const mitCommunity: Photo[] = [
  p("045", "Attendees lining up for lunch"),
  p("050", "Attendees in conversation"),
  p("051", "Two women in conversation in the auditorium"),
  p("079", "Attendees chatting in the auditorium"),
  p("048", "An attendee and a young guest at the conference"),
  p("049", "Attendees listening in the auditorium"),
  p("037", "Attendees applauding"),
  p("038", "An attendee in the audience signing and listening"),
  p("096", "An attendee listening in the audience"),
  p("097", "Audience members listening"),
  p("099", "Audience members listening in the auditorium"),
];

export const mitArt: Photo[] = [
  p("052", "Three quilted house panels with portraits of women"),
  p("090", "A row of quilted house panels in the lobby"),
  p("089", "A quilted house panel with a gold portrait"),
  p("046", "Attendees admiring the quilted art"),
  p("047", "An attendee beside the quilted art"),
  p("003", "Detail of a quilted panel with an orange dress and gold mask"),
  p("004", "Detail of a quilted panel with a blue sequined dress"),
  p("005", "Detail of a quilted panel with a green dress"),
  p("006", "Detail of a quilted panel with a gold face and feathers"),
  p("007", "Copies of Exploring the Legacy stacked on a table"),
  p("008", "Close view of Exploring the Legacy: People and Places of Significance"),
  p("091", "A portrait of Bob Moses on an easel"),
];

export const mitPhotoSections = [
  { title: "Welcome and Keynote", photos: mitWelcome },
  { title: "The MacArthur Conversation", photos: mitMacArthur },
  { title: "Fireside Chat", photos: mitFireside },
  { title: "Breakout Groups", photos: mitBreakouts },
  { title: "Closing Remarks", photos: mitClosing },
  { title: "Community", photos: mitCommunity },
  { title: "Art and Books", photos: mitArt },
];
