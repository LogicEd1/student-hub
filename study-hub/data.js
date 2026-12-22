// Edit this file to add subjects, boards and your own notes.
// Row format: [level, board, subject, code, notesUrl (optional)]
const rows = [];
const add = (level, board, list) => list.split(",").forEach(x => {
  const [name, code = ""] = x.split(":");
  rows.push([level, board, name, code, ""]);
});
add("O Level","Cambridge","Mathematics D:4024,Additional Mathematics:4037,Physics:5054,Chemistry:5070,Biology:5090,Computer Science:2210,English Language:1123,Economics:2281,Accounting:7707,Business Studies:7115,Pakistan Studies:2059,Islamiyat:2058,Urdu Second Language:3248");
add("IGCSE","Cambridge","Mathematics:0580,Additional Mathematics:0606,Physics:0625,Chemistry:0620,Biology:0610,Computer Science:0478,English First Language:0500,Economics:0455,Accounting:0452,Business Studies:0450");
add("IGCSE","Pearson Edexcel","Mathematics A,Physics,Chemistry,Biology,English Language A");
add("A Level","Cambridge","Mathematics:9709,Further Mathematics:9231,Physics:9702,Chemistry:9701,Biology:9700,Computer Science:9618,English Language:9093,Economics:9708,Accounting:9706,Business:9609");
add("A Level","Pearson Edexcel","Mathematics,Physics,Chemistry,Biology,Economics");
add("A Level","AQA","Mathematics,Physics,Chemistry,Biology,Psychology");
add("A Level","OCR","Mathematics,Physics,Chemistry,Computer Science");

const official = {
  "Cambridge": ["cambridgeinternational.org", "https://www.cambridgeinternational.org"],
  "Pearson Edexcel": ["qualifications.pearson.com", "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html"],
  "AQA": ["aqa.org.uk", "https://www.aqa.org.uk/find-past-papers-and-mark-schemes"],
  "OCR": ["ocr.org.uk", "https://www.ocr.org.uk/qualifications/past-paper-finder/"]
};
const otherBoards = [
  ["IB", "https://www.ibo.org"],
  ["AKU-EB", "https://examinationboard.aku.edu"],
  ["Federal Board (FBISE)", "https://www.fbise.edu.pk"],
  ["Karachi Matric (BSEK)", "https://www.bsek.edu.pk"],
  ["Karachi Inter (BIEK)", "https://www.biek.edu.pk"]
];
