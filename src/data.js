// Replace images: put files in public/images/ using these names.
const L = (id, name, text, features) => ({ id, name, text, features, image: `/images/${id}.jpg` })
export const lifts = [
  L('home','Home Elevators','Everyday floor-to-floor access inside your house.',['Compact footprint','Custom cabin finishes']),
  L('villa','Villa and Duplex Lifts','Made to suit interiors across two or more levels.',['Design to match decor','Flexible stops']),
  L('passenger','Residential Passenger Lifts','Shared lifts for apartment buildings.',['Multiple capacities','Automatic doors']),
  L('glass','Glass Elevators','Open views with a light, architectural look.',['Glass cabin options','Feature placement']),
  L('traction','Traction Elevators','Rope or belt driven lifts for a range of building heights.',['Counterweighted','Suits taller buildings']),
  L('luxury','Luxury Elevators','Premium materials and detailing.',['Choice of materials','Accent lighting']),
  L('custom','Customized Building Lifts','Planned around your building and usage.',['Site-specific sizing','Residential or commercial']),
  L('small','Small Space Home Lifts','For homes where space is limited.',['Narrow shaft options','Retrofit assessment']),
]
export const company = {
  name: 'Star Enterprises', phone: '9000285597', gstin: '36ACAPI6198M1Z4',
  address: 'Plot No. 77, SVCIE Phase II, Balanagar, Medchal-Malkajgiri, Telangana – 500037',
}
const n = '919000285597'
export const waLink = (msg='Hello Skylight Lifts, I would like a lift quotation.') =>
  `https://wa.me/${/^\d+$/.test(n||'') ? n : ''}?text=${encodeURIComponent(msg)}`