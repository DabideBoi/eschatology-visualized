import { ProphecyView } from '@/types';

export const prophecyViews: ProphecyView[] = [
  {
    id: 'idealist',
    name: 'Idealist',
    shortName: 'Idealist',
    description: 'Interprets Revelation as symbolic representations of timeless spiritual truths.',
    icon: 'glasses',
    gist: 'Timeless spiritual truths depicted symbolically in the visions. The book of Revelation is not about specific historical events but about the ongoing struggle between good and evil.',
    pros: [
      'Emphasizes the timeless relevance of Revelation',
      'Avoids the pitfalls of date-setting and failed predictions',
      'Focuses on spiritual application for all generations',
      'Recognizes the highly symbolic nature of apocalyptic literature',
      'Applicable to believers in any era or culture',
    ],
    cons: [
      'May neglect the historical context of the original audience',
      'Can make the text mean almost anything',
      'Downplays the predictive element of prophecy',
      'May not take the text\'s claims to predict the future seriously',
      'Can lead to overly subjective interpretations',
    ],
  },
  {
    id: 'futurist',
    name: 'Futurist',
    shortName: 'Futurist',
    description: 'Views most of Revelation as prophecy yet to be fulfilled in the end times.',
    icon: 'clock',
    gist: 'Everything after chapter 3 (or 18) is to be fulfilled in the future. The events described in Revelation will occur during a future tribulation period and the return of Christ.',
    pros: [
      'Takes the predictive nature of prophecy seriously',
      'Provides a coherent framework for understanding end-times events',
      'Maintains the relevance of Revelation for future generations',
      'Aligns with a literal interpretation of prophetic texts',
      'Preserves the hope of Christ\'s imminent return',
    ],
    cons: [
      'May neglect the relevance of Revelation to its original audience',
      'Can lead to speculation about current events',
      'Has produced many failed predictions throughout history',
      'May overlook symbolic elements in the text',
      'Can create anxiety about end-times scenarios',
    ],
  },
  {
    id: 'preterist',
    name: 'Preterist',
    shortName: 'Preterist',
    description: 'Believes most prophecies were fulfilled in the first century, particularly in AD 70.',
    icon: 'temple',
    gist: 'Everything was fulfilled before AD 70, shortly after the writing of Revelation. The destruction of Jerusalem and the temple fulfilled the prophecies of judgment.',
    pros: [
      'Takes seriously the time indicators in the text ("soon," "near")',
      'Connects Revelation to its original historical context',
      'Avoids speculation about future events',
      'Emphasizes the judgment on first-century Israel',
      'Provides a coherent interpretation of difficult passages',
    ],
    cons: [
      'May not adequately explain passages about Christ\'s return',
      'Requires an early date for Revelation (before AD 70)',
      'Can diminish the future hope of believers',
      'May not account for all the cosmic imagery',
      'Full preterism denies a future bodily resurrection',
    ],
  },
  {
    id: 'historicist',
    name: 'Historicist',
    shortName: 'Historicist',
    description: 'Sees Revelation as a prophetic overview of church history from the first century to the end.',
    icon: 'pillar',
    gist: 'God revealed the entire church age in advance through the symbolic visions. Revelation provides a prophetic timeline of major events throughout Christian history.',
    pros: [
      'Connects Revelation to actual historical events',
      'Was the dominant view during the Reformation',
      'Shows God\'s sovereignty over all of history',
      'Provides meaning for believers throughout church history',
      'Identifies the papacy and other institutions in prophecy',
    ],
    cons: [
      'Interpretations vary widely among historicists',
      'Difficult to achieve consensus on which events fulfill which prophecies',
      'May impose Western church history onto the text',
      'Can lead to anti-Catholic bias',
      'Less popular in modern scholarship',
    ],
  },
];

export const prophecyViewIds = prophecyViews.map(view => view.id);
