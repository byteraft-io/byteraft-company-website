/* English, written for an English reader rather than translated. A "|" in a heading marks where a line may break. */
export default {
  lang: 'en-HK', base: '/demo/en/', back: '/en/web-design/', other: { label: '中文', lang: 'zh-Hant-HK', name: '中文' },
  bar: ['Sample website', 'by Byteraft', 'Back to Byteraft'], skip: 'Skip to main content', brand: 'Twenty-Four Degrees', suffix: 'Twenty-Four Degrees (sample website)',
  nav: { home: 'Home', services: 'Services', prices: 'Prices', about: 'About', contact: 'Contact' }, navLabel: 'Main menu', ask: 'Ask for a quote',
  units: { window: 'Window unit', wall: 'Wall split unit', ceiling: 'Ceiling cassette', floor: 'Floor-standing unit' }, from: 'from', phone: 'Phone', tel: '0000 0000',
  foot: { address: '24 Sample Street', hours: 'Monday to Saturday, 9 am to 7 pm', note: 'This is a sample website. The company, phone number, address and prices are made up.' },

  home: {
    title: 'Air-con cleaning, repairs and installation', desc: 'Sample website: air-con cleaning, repairs, installation and yearly plans for shops, with prices by type of unit. The company and its prices are made up.',
    h1: 'Air-con cleaning,|repairs and|installation', lead: 'For homes, shops and offices. Prices are listed by type of unit, and you have a quote before anyone comes round.',
    services: { h: 'What we do|and what it costs', rows: [
      ['clean', 'Cleaning', 'We take out the front panel and the fan, wash them, and test the unit before we go.', 'per unit', '500', true],
      ['repair', 'Repairs', 'Not cold, dripping, smelly or dead: we look first, then give you a price.', 'to inspect', '300', false],
      ['install', 'Installation', 'New units and replacements. We measure the room and tell you what size to buy.', 'per unit', '800', true],
      ['plan', 'Yearly plan', 'For shops and offices, with two cleanings a year.', 'per unit a year', '900', true]] },
    inside: { h: 'The five parts|we clean', p: 'This is a wall unit seen from the side. Warm air goes in at the top, gives up its heat to the coil, and the fan blows it out again. Dust anywhere along the way leaves the room warmer than it should be.',
      parts: [['Filter', 'Full of dust, it lets less air through.'], ['Coil', 'Under a layer of dust, it can’t cool the air properly.'], ['Fan', 'When it goes mouldy, you smell it as soon as you switch on.'], ['Drip tray', 'Once it fills with dirt, water runs down the wall.'], ['Drain pipe', 'If it blocks, the water comes back into the room.']], alt: 'Section through a wall unit showing the filter, coil, fan, drip tray and drain pipe. Warm air enters at the top and cold air leaves at the bottom.' },
    area: { h: 'Hong Kong Island,|Kowloon and the|New Territories', p: 'On Lantau we go to Tung Chung and Discovery Bay, by arrangement.', alt: 'Map of Hong Kong', names: [['New Territories', 395, 205], ['Kowloon', 575, 425], ['HK Island', 545, 566]],
      groups: [['Hong Kong Island', ['Central and Western', 'Wan Chai', 'Eastern', 'Southern']], ['Kowloon', ['Yau Tsim Mong', 'Sham Shui Po', 'Kowloon City', 'Wong Tai Sin', 'Kwun Tong']], ['New Territories', ['Kwai Tsing', 'Tsuen Wan', 'Tuen Mun', 'Yuen Long', 'North', 'Tai Po', 'Sha Tin', 'Sai Kung', 'Tung Chung', 'Discovery Bay']]],
      ask: 'For a price, tell us the type of unit, how many you have, and your district.' },
  },

  services: {
    title: 'Services: cleaning, repairs, installation, yearly plan', desc: 'Sample website: what each air-con service includes, how long it takes and what to have ready.',
    h1: 'Services', lead: 'All four are priced by type of unit, and you have a quote before we come.', links: [['clean', 'Cleaning'], ['repair', 'Repairs'], ['install', 'Installation'], ['plan', 'Yearly plan']],
    clean: { h: 'Cleaning', price: ['per unit', '500', true], p: ['We cover your furniture and floor first, then take out the front panel, filter, fan and drip tray and wash each one. The coil stays in the unit and is rinsed with a water jet, and we flush the drain pipe.', 'Once everything is back in place we run the unit for fifteen minutes, take the temperature of the air coming out, and check that the water drains away.'],
      facts: [['How long', 'About an hour per unit'], ['How often', 'Once a year at home; every six months in restaurants and hair salons'], ['Please have ready', 'A metre of clear floor under the unit, a tap and a socket']], cap: ['Six months without a wash', 'Just washed'], alt: 'Close-up of a filter: clogged with dust on the left, clean on the right.' },
    repair: { h: 'Repairs', price: ['to inspect', '300', false], p: 'These are the five faults we see most. If you go ahead with the repair, we take the inspection fee off the bill.',
      faults: [['cold', 'Not cold', 'Usually dust on the coil, which a cleaning puts right. Only if that doesn’t help do we check the refrigerant.'], ['drip', 'Dripping', 'A blocked drain pipe, or a unit fitted so that it leans into the room.'], ['smell', 'Smelly', 'Mould on the fan and in the drip tray. It normally goes after a cleaning.'], ['noise', 'Noisy', 'Dust has put the fan off balance, or the motor is worn. On a window unit, it may be a loose frame.'], ['dead', 'Dead', 'Check the breaker first. After that we test the remote, the wiring and the circuit board.']] },
    install: { h: 'Installation', price: ['per unit', '800', true], p: ['Measure the room before you buy. A unit that’s too small never gets there, even running all night. One that’s too big keeps switching itself on and off, and the room ends up cold and damp.', 'For a window unit, measure the opening: width, height and depth. For a split unit, send us a photo of where the outdoor part will go. If it needs scaffolding, we quote for that separately.'],
      dims: ['Width', 'Height', 'Depth'], dimsAlt: 'Which sides of the window opening are its width, height and depth.', fig: 'Room size and unit size', rooms: [[70, '¾ HP'], [100, '1 HP'], [150, '1½ HP'], [200, '2 HP']], ft: 'sq ft', note: 'Afternoon sun or a flat roof above? Go up one size.', alt: 'Unit size by room: up to 70 square feet three-quarter horsepower, up to 100 one horsepower, up to 150 one and a half, up to 200 two.' },
    plan: { h: 'Yearly plan', price: ['per unit a year', '900', true], p: ['For shops and offices. We clean in April, before the heat, and again in October. If a unit breaks down in between, the inspection is free.', 'Two units minimum, one year at a time.'],
      cap: 'Average temperature in Hong Kong by month. From May to October it is above 24°.', src: 'Source: Hong Kong Observatory, 1991 to 2020 averages', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], visit: 'Clean', alt: 'Average temperature by month in Hong Kong: January 16.5 degrees, April 23, July 28.9, October 25.7, December 18.2. Cleaning visits in April and October.' },
  },

  prices: {
    title: 'Prices for cleaning, installation and repairs', desc: 'Sample website: prices for window, wall, ceiling and floor-standing air conditioners. The figures are made up.',
    h1: 'Prices', lead: 'Per unit, in Hong Kong dollars, with labour and basic materials included.', table: 'Prices for four types of air conditioner',
    rows: [['One cleaning', ['500', '650', '1,200', '900']], ['Installation', ['800', '3,200', '6,800', '4,200']], ['Yearly plan', ['900', '1,200', '2,200', '1,650']]],
    notes: ['Window units of 2 HP or more: add $100 for a cleaning.', 'Split units: the cleaning price covers the indoor part. Add $300 for the outdoor part.', 'Installing a split or floor-standing unit includes three metres of copper pipe. Extra pipe is $150 a metre.', 'Three or more units cleaned at one address on one day: $50 off each.'],
    repair: { h: 'Repairs', p: 'You pay the inspection fee first. If you go ahead with the repair, we take it off the bill.', rows: [['Inspection', '300', false], ['Clear a blocked drain pipe', '400', false], ['Top up refrigerant', '600', true], ['Replace the fan motor', '900', true], ['Replace the circuit board', '1,200', true]] },
    extra: { h: 'We quote|separately when', rows: ['the outdoor unit can only be reached by scaffolding or gondola', 'the window needs a steel bracket or a new frame', 'the wiring or the breaker is too small and has to be replaced', 'the building only allows work at night or on holidays'] },
  },

  about: {
    title: 'About us, and what to check before you call', desc: 'Sample website: how this made-up air-con company works, and three things to check yourself before you call.',
    h1: 'About us', lead: 'We do air conditioners and nothing else.',
    line: 'In summer it’s 33° outside.|Inside it should be 24°.|The nine degrees between|are our job.',
    p: ['The person who answers the phone is a technician, and so is the person who comes round. That way the first call is enough to talk through the fault and roughly what it will cost.', 'Sometimes we open a unit and find something nobody could have seen when we quoted. We stop, show you the part, tell you what it adds to the price, and carry on only if you agree. The old parts stay with you until you decide what to do with them.', 'If the same fault comes back within thirty days, so do we, at no charge.'],
    check: { h: 'Before you call,|check three things', p: 'When an air conditioner stops cooling or won’t start, you can sometimes fix it yourself. Begin at the breaker and follow the line to the drain pipe. It takes about five minutes.',
      steps: [['Breaker', 'Open the fuse box and look for the switch marked for the air conditioner. If it has dropped, push it up once. If it drops again, leave it and call us.'], ['Filter', 'Switch off, open the panel, take the filter out and hold it up to the light. If no light comes through, rinse it under the tap and let it dry before you put it back.'], ['Drain pipe', 'Run the unit for half an hour, then look at the end of the pipe outside. If the pipe is dry but the unit is dripping, the pipe is blocked.']],
      after: 'All three fine and the room’s still warm? Then it’s time to call.', alt: 'One line runs from the breaker, through the filter of the air conditioner, to the dripping end of the pipe outside.' },
  },

  contact: {
    title: 'Contact and quotes', desc: 'Sample website: enquiry form. This is a sample, so nothing is sent or stored.',
    h1: 'Ask for|a quote', lead: 'Fill in the form, or phone and speak to a technician.',
    form: { name: 'Name', phone: 'Phone', phoneHelp: 'Eight digits', unit: 'Type of unit', area: 'District', msg: 'What’s wrong, or what you need', optional: 'optional', msgHelp: 'For example: the window unit in the bedroom drips. Saturday morning would suit.', choose: 'Please choose', unsure: 'Not sure', send: 'Send enquiry', note: 'This is a sample form. Nothing is sent when you press the button.',
      err: { name: 'Please enter your name.', phone: 'Please enter your phone number.', phone8: 'A phone number has eight digits.', unit: 'Please choose a type of unit. “Not sure” is fine.', area: 'Please choose a district.' }, left: 'Still to fill in: #.',
      done: { h: 'End of the sample.|Nothing was sent', p: 'This is a sample website. What you typed has not been sent or stored, and it disappears when you leave the page.', p2: 'A real website would email this enquiry to the company:', again: 'Start again' } },
  },
};
