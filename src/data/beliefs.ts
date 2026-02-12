/**
 * What We Believe - Eschatological Beliefs
 * Based on WBC ABCs of Christian Life Study 18 - The Return of Jesus Christ
 */

export interface ScriptureReference {
  reference: string;
  text: string;
}

export interface BeliefSection {
  id: string;
  title: string;
  description: string;
  keyPoints: string[];
  scriptures: ScriptureReference[];
}

export const beliefSections: BeliefSection[] = [
  {
    id: 'blessed-hope',
    title: 'The Blessed Hope',
    description:
      'The return of our Lord Jesus Christ is one of the cardinal doctrines of the Word of God. For each believer, the second coming of Christ is referred to as the "Blessed Hope."',
    keyPoints: [
      'Christ promised to return and receive believers unto Himself',
      'Jesus will come again in the same manner He ascended to heaven',
      'Christ will appear a second time for those who look for Him',
      'Believers should abide in Him with confidence for His coming',
      'When He appears, we shall be like Him and see Him as He is',
    ],
    scriptures: [
      {
        reference: 'Titus 2:13',
        text: 'Looking for that blessed hope, and the glorious appearing of the great God and our Savior Jesus Christ',
      },
      {
        reference: 'John 14:2-3',
        text: 'In my Father\'s house are many mansions: if it were not so, I would have told you. I go to prepare a place for you. And if I go and prepare a place for you, I will come again, and receive you unto myself; that where I am, there ye may be also.',
      },
      {
        reference: 'Acts 1:11',
        text: 'This same Jesus, which is taken up from you into heaven, shall so come in like manner as ye have seen him go into heaven.',
      },
      {
        reference: 'Hebrews 9:28',
        text: 'So Christ was once offered to bear the sins of many; and unto them that look for him shall he appear the second time without sin unto salvation.',
      },
      {
        reference: '1 John 3:2',
        text: 'Beloved, now are we the sons of God, and it doth not yet appear what we shall be: but we know that, when he shall appear, we shall be like him; for we shall see him as he is.',
      },
    ],
  },
  {
    id: 'two-stages',
    title: 'The Second Coming in Two Stages',
    description:
      'We believe the Second Coming of the Lord Jesus Christ is in two stages: the Rapture of the Saints and the Revelation of Jesus Christ.',
    keyPoints: [
      'Stage 1: The Rapture - Christ comes FOR His saints (in the air)',
      'Stage 2: The Revelation - Christ comes WITH His saints (to the earth)',
      'The Rapture is imminent and could occur at any moment',
      'The Revelation occurs after the tribulation period',
      'These two events are separated by a period of time',
    ],
    scriptures: [
      {
        reference: '1 Thessalonians 4:16-17',
        text: 'For the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God: and the dead in Christ shall rise first: Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air: and so shall we ever be with the Lord.',
      },
      {
        reference: 'Revelation 19:11-14',
        text: 'And I saw heaven opened, and behold a white horse; and he that sat upon him was called Faithful and True... And the armies which were in heaven followed him upon white horses, clothed in fine linen, white and clean.',
      },
    ],
  },
  {
    id: 'rapture',
    title: 'The Rapture of the Saints',
    description:
      'We believe in the pre-tribulation rapture of the church, where Christ will come for His saints before the tribulation period begins.',
    keyPoints: [
      'The dead in Christ shall rise first',
      'Living believers will be caught up together with them',
      'We will meet the Lord in the air',
      'Our bodies will be changed in a moment, in the twinkling of an eye',
      'This mortal shall put on immortality',
      'The rapture is imminent - it could happen at any time',
    ],
    scriptures: [
      {
        reference: '1 Thessalonians 4:16-17',
        text: 'For the Lord himself shall descend from heaven with a shout, with the voice of the archangel, and with the trump of God: and the dead in Christ shall rise first: Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air.',
      },
      {
        reference: '1 Corinthians 15:51-52',
        text: 'Behold, I shew you a mystery; We shall not all sleep, but we shall all be changed, In a moment, in the twinkling of an eye, at the last trump: for the trumpet shall sound, and the dead shall be raised incorruptible, and we shall be changed.',
      },
      {
        reference: '1 Corinthians 15:53',
        text: 'For this corruptible must put on incorruption, and this mortal must put on immortality.',
      },
    ],
  },
  {
    id: 'believers-exempt',
    title: 'Believers Exempt from Tribulation',
    description:
      'We believe that Christians will NOT pass through any of the tribulation period. God has not appointed us to wrath.',
    keyPoints: [
      'We are saved from Jacob\'s Trouble',
      'The Lord promised to keep His faithful church from the hour of temptation',
      'We are not appointed to wrath but to obtain salvation',
      'Christians are to be ready at all times, for the rapture is imminent',
      'We are to watch and pray to escape these things',
    ],
    scriptures: [
      {
        reference: 'Jeremiah 30:7',
        text: 'Alas! for that day is great, so that none is like it: it is even the time of Jacob\'s trouble, but he shall be saved out of it.',
      },
      {
        reference: 'Revelation 3:10',
        text: 'Because thou hast kept the word of my patience, I also will keep thee from the hour of temptation, which shall come upon all the world, to try them that dwell upon the earth.',
      },
      {
        reference: '1 Thessalonians 5:9',
        text: 'For God hath not appointed us to wrath, but to obtain salvation by our Lord Jesus Christ.',
      },
      {
        reference: 'Luke 21:36',
        text: 'Watch ye therefore, and pray always, that ye may be accounted worthy to escape all these things that shall come to pass, and to stand before the Son of man.',
      },
    ],
  },
  {
    id: 'judgment-seat',
    title: 'The Judgment Seat of Christ',
    description:
      'We believe that after the rapture, believers will appear before the Judgment Seat of Christ to receive rewards for their works.',
    keyPoints: [
      'Every believer will give account of themselves to God',
      'We will be judged for our works, not for salvation',
      'This is a judgment of rewards, not condemnation',
      'Works will be tested by fire - gold, silver, precious stones will remain',
      'Wood, hay, and stubble will be burned up',
    ],
    scriptures: [
      {
        reference: 'Romans 14:10-12',
        text: 'But why dost thou judge thy brother? or why dost thou set at nought thy brother? for we shall all stand before the judgment seat of Christ... So then every one of us shall give account of himself to God.',
      },
      {
        reference: '2 Corinthians 5:10',
        text: 'For we must all appear before the judgment seat of Christ; that every one may receive the things done in his body, according to that he hath done, whether it be good or bad.',
      },
      {
        reference: '1 Corinthians 3:12-15',
        text: 'Now if any man build upon this foundation gold, silver, precious stones, wood, hay, stubble; Every man\'s work shall be made manifest: for the day shall declare it, because it shall be revealed by fire; and the fire shall try every man\'s work of what sort it is.',
      },
    ],
  },
  {
    id: 'marriage-supper',
    title: 'The Marriage Supper of the Lamb',
    description:
      'We believe that during the tribulation period on earth, believers will participate in the Marriage Supper of the Lamb in heaven.',
    keyPoints: [
      'The church is the Bride of Christ',
      'The marriage of the Lamb will take place in heaven',
      'Blessed are those called to the marriage supper',
      'The Bride will be clothed in fine linen, clean and white',
      'The fine linen represents the righteousness of saints',
    ],
    scriptures: [
      {
        reference: 'Revelation 19:7-9',
        text: 'Let us be glad and rejoice, and give honour to him: for the marriage of the Lamb is come, and his wife hath made herself ready. And to her was granted that she should be arrayed in fine linen, clean and white: for the fine linen is the righteousness of saints. And he saith unto me, Write, Blessed are they which are called unto the marriage supper of the Lamb.',
      },
      {
        reference: '2 Corinthians 11:2',
        text: 'For I am jealous over you with godly jealousy: for I have espoused you to one husband, that I may present you as a chaste virgin to Christ.',
      },
    ],
  },
  {
    id: 'tribulation',
    title: 'Daniel\'s 70th Week (The Tribulation)',
    description:
      'We believe in a seven-year tribulation period known as Daniel\'s 70th Week, during which God\'s wrath will be poured out upon the earth.',
    keyPoints: [
      'This period lasts seven years (one "week" of years)',
      'It is a time of unprecedented trouble on earth',
      'The Man of Sin (Antichrist) will be revealed',
      'Satan will be cast down to earth at the mid-point',
      'The Great Tribulation occurs in the second half (3.5 years)',
      'It culminates in the visible return of Christ',
    ],
    scriptures: [
      {
        reference: 'Daniel 9:27',
        text: 'And he shall confirm the covenant with many for one week: and in the midst of the week he shall cause the sacrifice and the oblation to cease.',
      },
      {
        reference: 'Matthew 24:21',
        text: 'For then shall be great tribulation, such as was not since the beginning of the world to this time, no, nor ever shall be.',
      },
      {
        reference: 'Revelation 6:17',
        text: 'For the great day of his wrath is come; and who shall be able to stand?',
      },
      {
        reference: '2 Thessalonians 2:3',
        text: 'Let no man deceive you by any means: for that day shall not come, except there come a falling away first, and that man of sin be revealed, the son of perdition.',
      },
    ],
  },
  {
    id: 'revelation',
    title: 'The Revelation of Jesus Christ',
    description:
      'We believe Christ will return visibly to earth with His saints at the end of the tribulation to judge the nations and establish His kingdom.',
    keyPoints: [
      'Christ will return visibly on a white horse',
      'He will come with the armies of heaven',
      'Every eye shall see Him',
      'He will judge the nations in the Valley of Jehoshaphat',
      'He will destroy the Antichrist with the brightness of His coming',
      'The nations will mourn when they see Him coming',
    ],
    scriptures: [
      {
        reference: 'Revelation 19:11-14',
        text: 'And I saw heaven opened, and behold a white horse; and he that sat upon him was called Faithful and True, and in righteousness he doth judge and make war... And the armies which were in heaven followed him upon white horses.',
      },
      {
        reference: 'Matthew 24:29-30',
        text: 'Immediately after the tribulation of those days shall the sun be darkened, and the moon shall not give her light... And then shall appear the sign of the Son of man in heaven: and then shall all the tribes of the earth mourn, and they shall see the Son of man coming in the clouds of heaven with power and great glory.',
      },
      {
        reference: 'Revelation 1:7',
        text: 'Behold, he cometh with clouds; and every eye shall see him, and they also which pierced him: and all kindreds of the earth shall wail because of him.',
      },
    ],
  },
  {
    id: 'millennium',
    title: 'The Millennium',
    description:
      'We believe in a literal 1000-year reign of Christ on earth following His return, during which Satan will be bound and righteousness will prevail.',
    keyPoints: [
      'Christ will reign on earth for 1000 years',
      'Satan will be bound in the bottomless pit',
      'It will be a time of unprecedented peace',
      'Nations will beat swords into plowshares',
      'The earth will be full of the knowledge of the Lord',
      'Jesus will be worshiped as King in Jerusalem',
      'Nature itself will be transformed - the wolf will dwell with the lamb',
    ],
    scriptures: [
      {
        reference: 'Revelation 20:2-3',
        text: 'And he laid hold on the dragon, that old serpent, which is the Devil, and Satan, and bound him a thousand years, And cast him into the bottomless pit.',
      },
      {
        reference: 'Revelation 20:4',
        text: 'And I saw thrones, and they sat upon them, and judgment was given unto them... and they lived and reigned with Christ a thousand years.',
      },
      {
        reference: 'Isaiah 2:4',
        text: 'And he shall judge among the nations, and shall rebuke many people: and they shall beat their swords into plowshares, and their spears into pruning hooks: nation shall not lift up sword against nation, neither shall they learn war any more.',
      },
      {
        reference: 'Isaiah 11:6-9',
        text: 'The wolf also shall dwell with the lamb, and the leopard shall lie down with the kid... They shall not hurt nor destroy in all my holy mountain: for the earth shall be full of the knowledge of the LORD, as the waters cover the sea.',
      },
      {
        reference: 'Zechariah 14:16',
        text: 'And it shall come to pass, that every one that is left of all the nations which came against Jerusalem shall even go up from year to year to worship the King, the LORD of hosts.',
      },
    ],
  },
];

export const closingExhortation: ScriptureReference = {
  reference: 'Titus 2:11-13',
  text: 'For the grace of God that bringeth salvation hath appeared to all men, Teaching us that, denying ungodliness and worldly lusts, we should live soberly, righteously, and godly, in this present world; Looking for that blessed hope, and the glorious appearing of the great God and our Saviour Jesus Christ.',
};
