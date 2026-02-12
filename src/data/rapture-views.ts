import { RaptureView } from '@/types';
import { colors } from './colors';

export const raptureViews: RaptureView[] = [
  {
    id: 'pre-trib',
    name: 'Pre-Tribulation Rapture',
    shortName: 'Pre-Trib',
    description: 'The church is raptured before the seven-year tribulation period begins.',
    rapturePosition: 'before',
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
          label: 'TRIBULATION (7 YEARS)',
          color: colors.coral,
          startPercent: 40,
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
          position: 60,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
      ],
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'RAPTURE TIMING',
        description: 'The rapture occurs before the tribulation. Christ comes secretly for His church.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The church is absent during the 7-year tribulation. This period is God\'s wrath on the unbelieving world.',
      },
      {
        topic: 'millennium',
        title: 'KEY VERSES',
        description: '1 Thessalonians 4:16-17, 1 Corinthians 15:51-52, Revelation 3:10 (kept from the hour of trial).',
      },
      {
        topic: 'resurrection',
        title: 'IMMINENCE',
        description: 'The rapture is imminent - it could happen at any moment with no preceding signs.',
      },
    ],
  },
  {
    id: 'mid-trib',
    name: 'Mid-Tribulation Rapture',
    shortName: 'Mid-Trib',
    description: 'The church is raptured at the midpoint of the seven-year tribulation (3.5 years in).',
    rapturePosition: 'middle',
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
          id: 'tribulation',
          label: 'TRIBULATION (7 YEARS)',
          color: colors.coral,
          startPercent: 35,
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
          id: 'rapture',
          type: 'rapture',
          label: 'RAPTURE',
          position: 47.5,
          color: colors.textDark,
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
      ],
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'RAPTURE TIMING',
        description: 'The rapture occurs at the midpoint of the tribulation, at the sounding of the seventh trumpet.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The church experiences the first half of the tribulation but is spared from the Great Tribulation (last 3.5 years).',
      },
      {
        topic: 'millennium',
        title: 'KEY VERSES',
        description: 'Revelation 11:15 (seventh trumpet), Daniel 7:25, 9:27 (time, times, and half a time).',
      },
      {
        topic: 'resurrection',
        title: 'DISTINCTION',
        description: 'Distinguishes between tribulation (which the church may face) and God\'s wrath (from which the church is exempt).',
      },
    ],
  },
  {
    id: 'post-trib',
    name: 'Post-Tribulation Rapture',
    shortName: 'Post-Trib',
    description: 'The church goes through the entire tribulation and is raptured at Christ\'s second coming.',
    rapturePosition: 'after',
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
          id: 'tribulation',
          label: 'TRIBULATION',
          color: colors.teal,
          startPercent: 35,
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
          id: 'secondComing',
          type: 'secondComing',
          label: '2nd COMING / RAPTURE',
          position: 55,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
      ],
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'RAPTURE TIMING',
        description: 'The rapture and second coming are a single event. Believers are caught up to meet Christ as He descends.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The church goes through the tribulation, which purifies and strengthens believers.',
      },
      {
        topic: 'millennium',
        title: 'KEY VERSES',
        description: 'Matthew 24:29-31 (after the tribulation), 2 Thessalonians 2:1-3 (gathering at His coming).',
      },
      {
        topic: 'resurrection',
        title: 'PROTECTION',
        description: 'God protects His people through tribulation (as with Israel in Egypt), not by removing them from it.',
      },
    ],
  },
  {
    id: 'pre-wrath',
    name: 'Pre-Wrath Rapture',
    shortName: 'Pre-Wrath',
    description: 'The church is raptured before God\'s wrath is poured out, sometime during the second half of the tribulation.',
    rapturePosition: 'pre-wrath',
    timeline: {
      segments: [
        {
          id: 'churchAge',
          label: 'THE CHURCH AGE',
          color: colors.blue,
          startPercent: 0,
          endPercent: 30,
        },
        {
          id: 'tribulation',
          label: 'TRIBULATION',
          color: colors.teal,
          startPercent: 30,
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
          id: 'rapture',
          type: 'rapture',
          label: 'RAPTURE',
          position: 52,
          color: colors.textDark,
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
      ],
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'RAPTURE TIMING',
        description: 'The rapture occurs after the abomination of desolation but before the Day of the Lord\'s wrath.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'Distinguishes between Satan\'s wrath/persecution (which the church faces) and God\'s wrath (from which the church is exempt).',
      },
      {
        topic: 'millennium',
        title: 'KEY VERSES',
        description: 'Matthew 24:15-31 (after abomination, before cosmic signs), Joel 2:31 (before the Day of the Lord).',
      },
      {
        topic: 'resurrection',
        title: 'DAY OF THE LORD',
        description: 'The Day of the Lord\'s wrath begins after the cosmic disturbances (sun darkened, moon to blood).',
      },
    ],
  },
];

export const raptureViewIds = raptureViews.map(view => view.id);
