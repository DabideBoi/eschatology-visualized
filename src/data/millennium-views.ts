import { MillenniumView } from '@/types';
import { colors } from './colors';

export const millenniumViews: MillenniumView[] = [
  {
    id: 'historic-premil',
    name: 'Historic Premillennialism',
    shortName: 'Historic Premil',
    description: 'Christ returns before a literal thousand-year reign on earth. The church goes through the tribulation.',
    societyTrend: 'declining',
    timeline: {
      segments: [
        {
          id: 'churchAge',
          label: 'THE CHURCH AGE',
          color: colors.blue,
          startPercent: 0,
          endPercent: 45,
        },
        {
          id: 'tribulation',
          label: 'TRIBULATION',
          color: colors.teal,
          startPercent: 45,
          endPercent: 60,
        },
        {
          id: 'millennium',
          label: 'MILLENNIUM',
          color: colors.blue,
          startPercent: 60,
          endPercent: 85,
        },
        {
          id: 'eternity',
          label: 'ETERNITY',
          color: colors.darkBlue,
          startPercent: 85,
          endPercent: 100,
        },
      ],
      events: [
        {
          id: 'cross',
          type: 'cross',
          label: '',
          position: 0,
          color: colors.darkRed,
        },
        {
          id: 'secondComing',
          type: 'secondComing',
          label: '2nd COMING',
          position: 60,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
        {
          id: 'judgment',
          type: 'judgment',
          label: 'JUDGEMENT',
          position: 85,
          color: colors.coral,
        },
      ],
      societyArrow: {
        label: 'SOCIETY GROWS PROGRESSIVELY MORE EVIL',
        color: colors.olive,
        direction: 'declining',
      },
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'SECOND COMING',
        description: 'The rapture and second coming are simultaneous. Christ returns visibly to establish His kingdom.',
      },
      {
        topic: 'millennium',
        title: 'MILLENNIUM',
        description: 'A literal 1000-year reign of Christ on earth after His return. Saints reign with Christ during this period.',
      },
      {
        topic: 'resurrection',
        title: 'RESURRECTION',
        description: 'Believers are resurrected at the beginning of the millennium, unbelievers at the end of it.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The Church goes through the tribulation, which purifies the Church (post-trib rapture view).',
      },
    ],
  },
  {
    id: 'dispensational-premil',
    name: 'Dispensational Premillennialism',
    shortName: 'Dispensational Premil',
    description: 'Christ returns in two phases: first secretly for the church (rapture), then publicly to establish His kingdom.',
    societyTrend: 'declining',
    timeline: {
      segments: [
        {
          id: 'churchAge',
          label: 'THE CHURCH AGE',
          color: colors.blue,
          startPercent: 0,
          endPercent: 40,
        },
        {
          id: 'tribulation',
          label: 'TRIBULATION',
          color: colors.teal,
          startPercent: 40,
          endPercent: 55,
        },
        {
          id: 'millennium',
          label: 'MILLENNIUM',
          color: colors.blue,
          startPercent: 55,
          endPercent: 85,
        },
        {
          id: 'eternity',
          label: 'ETERNITY',
          color: colors.darkBlue,
          startPercent: 85,
          endPercent: 100,
        },
      ],
      events: [
        {
          id: 'cross',
          type: 'cross',
          label: '',
          position: 0,
          color: colors.darkRed,
        },
        {
          id: 'rapture',
          type: 'rapture',
          label: 'RAPTURE',
          position: 40,
          color: colors.textDark,
        },
        {
          id: 'secondComing',
          type: 'secondComing',
          label: '2nd COMING',
          position: 55,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
        {
          id: 'judgment',
          type: 'judgment',
          label: 'JUDGEMENT',
          position: 85,
          color: colors.coral,
        },
      ],
      societyArrow: {
        label: 'SOCIETY GROWS PROGRESSIVELY MORE EVIL',
        color: colors.olive,
        direction: 'declining',
      },
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'SECOND COMING',
        description: 'Two phases: rapture of church, then rule on earth 7 years later. The rapture is secret and imminent.',
      },
      {
        topic: 'millennium',
        title: 'MILLENNIUM',
        description: 'A literal 1000-year reign of Christ on earth. God\'s promises to Israel will be literally fulfilled.',
      },
      {
        topic: 'resurrection',
        title: 'RESURRECTION',
        description: 'Multiple resurrections: church at rapture, tribulation saints at second coming, unbelievers after millennium.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The Church is raptured before the tribulation (pre-trib). The tribulation is God\'s judgment on unbelieving Israel and the world.',
      },
    ],
  },
  {
    id: 'amil',
    name: 'Amillennialism',
    shortName: 'Amillennialism',
    description: 'The millennium is the present reign of Christ in heaven and in the hearts of believers. No literal future millennium.',
    societyTrend: 'neutral',
    timeline: {
      segments: [
        {
          id: 'churchAge',
          label: 'THE CHURCH AGE / MILLENNIUM',
          color: colors.blue,
          startPercent: 0,
          endPercent: 75,
        },
        {
          id: 'eternity',
          label: 'ETERNITY',
          color: colors.darkBlue,
          startPercent: 75,
          endPercent: 100,
        },
      ],
      events: [
        {
          id: 'cross',
          type: 'cross',
          label: '',
          position: 0,
          color: colors.darkRed,
        },
        {
          id: 'secondComing',
          type: 'secondComing',
          label: '2nd COMING',
          position: 75,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
        {
          id: 'judgment',
          type: 'judgment',
          label: 'JUDGEMENT',
          position: 78,
          color: colors.coral,
        },
      ],
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'SECOND COMING',
        description: 'Single event: Christ returns, resurrects all, judges all, and ushers in the eternal state.',
      },
      {
        topic: 'millennium',
        title: 'MILLENNIUM',
        description: 'Present and spiritual - Christ rules now in heaven and in the hearts of believers. The 1000 years is symbolic.',
      },
      {
        topic: 'resurrection',
        title: 'RESURRECTION',
        description: 'General resurrection of all people at Christ\'s return, followed immediately by final judgment.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The Church experiences tribulation throughout history. There may be intensified tribulation before Christ\'s return.',
      },
    ],
  },
  {
    id: 'postmil',
    name: 'Postmillennialism',
    shortName: 'Postmillennialism',
    description: 'Christ returns after the millennium, a golden age brought about by the spread of the gospel.',
    societyTrend: 'improving',
    timeline: {
      segments: [
        {
          id: 'churchAge',
          label: 'THE CHURCH AGE',
          color: colors.blue,
          startPercent: 0,
          endPercent: 35,
        },
        {
          id: 'millennium',
          label: 'MILLENNIUM (GOLDEN AGE)',
          color: colors.forest,
          startPercent: 35,
          endPercent: 75,
        },
        {
          id: 'eternity',
          label: 'ETERNITY',
          color: colors.darkBlue,
          startPercent: 75,
          endPercent: 100,
        },
      ],
      events: [
        {
          id: 'cross',
          type: 'cross',
          label: '',
          position: 0,
          color: colors.darkRed,
        },
        {
          id: 'secondComing',
          type: 'secondComing',
          label: '2nd COMING',
          position: 75,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
        {
          id: 'judgment',
          type: 'judgment',
          label: 'JUDGEMENT',
          position: 78,
          color: colors.coral,
        },
      ],
      societyArrow: {
        label: 'SOCIETY GROWS PROGRESSIVELY MORE CHRISTIAN',
        color: colors.forest,
        direction: 'improving',
      },
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'SECOND COMING',
        description: 'Christ returns after the millennium to judge and usher in the eternal state.',
      },
      {
        topic: 'millennium',
        title: 'MILLENNIUM',
        description: 'A golden age on earth before Christ\'s return, brought about by the spread of the gospel. May not be literally 1000 years.',
      },
      {
        topic: 'resurrection',
        title: 'RESURRECTION',
        description: 'General resurrection of all people at Christ\'s return after the millennium.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'Brief period of apostasy and tribulation at the end of the millennium before Christ\'s return.',
      },
    ],
  },
];

export const millenniumViewIds = millenniumViews.map(view => view.id);
