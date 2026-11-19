// Preview of the premium graphics layer (stills for review). props: {scene: 'slot' | 'feed' | 'bank'}
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, getInputProps, staticFile} from 'remotion';
import {useT, Background, SANS, clamp, lerp} from '../../kit/kit.jsx';
import {GlossySlot, PhoneFrame, IGFeed, BankIllustration, CoinStream, Card3D, CameraPush} from '../../kit/premium.jsx';

const NAVY = '#14233C', CORAL = '#FF4F40';
const P = (f) => `projects/monzo-paid-ads-01/${f}`;
const Mark = ({size, color}) => <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/monzo.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}}/>;
const BRANDS = [['Ryanair', '#073590'], ['Nike', '#111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3']];
const scene = getInputProps().scene ?? 'slot';

const Slot = () => {
  const t = useT();
  const land = 1.4;
  const u = clamp((t - 0.2) / (land - 0.2));
  const pos = BRANDS.length * 3 * (1 - Math.pow(1 - u, 3));
  return (
    <AbsoluteFill>
      <Background theme="brand"/>
      <CameraPush t={t} from={0} to={3}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', font: `900 64px ${SANS}`, color: 'white', letterSpacing: -2}}>IF I RAN THE PAID ADS FOR…</div>
        <GlossySlot t={t} x={100} y={420} w={760} items={BRANDS} pos={pos} blur={t < land ? Math.min(10, 14 * (1 - u)) : 0} landedAt={land} pullP={t > 0.2 && t < 0.6 ? 1 : 0}
          landed={{name: 'Monzo', color: NAVY, logo: <div style={{width: 130, height: 130, borderRadius: 32, background: CORAL, display: 'grid', placeItems: 'center', boxShadow: '0 12px 30px rgba(255,79,64,.45)'}}><Mark size={84} color="white"/></div>}}
          body={NAVY} accent={CORAL}/>
      </CameraPush>
    </AbsoluteFill>
  );
};
const Feed = () => {
  const t = useT();
  const posts = [
    {account: 'monzo', avatar: <Mark size={22} color={CORAL}/>, mediaBg: '#2D3B55', headline: 'Banking made simple', cta: 'Get the app'},
    {account: 'monzo', avatar: <Mark size={22} color={CORAL}/>, media: P('photos/03-helsinki-airport-departure-hall-2.jpg'), headline: 'Spend abroad with no fees', cta: 'Get the app', liked: true},
  ];
  return (
    <AbsoluteFill>
      <Background theme="brand"/>
      <CameraPush t={t} from={0} to={3} z1={1.04}>
        <PhoneFrame x={270} y={330} w={540} tilt={-3}>
          <IGFeed w={505} scroll={lerp(0, 560, clamp(t / 2))} posts={posts}/>
        </PhoneFrame>
        <div style={{position: 'absolute', left: 60, top: 470, padding: '12px 22px', borderRadius: 16, background: 'white', font: `800 30px ${SANS}`, color: NAVY, transform: 'rotate(-5deg)', boxShadow: '0 20px 40px rgba(0,0,0,.35)'}}>✓ Sharp</div>
        <div style={{position: 'absolute', left: 720, top: 1150, padding: '10px 24px', border: `6px solid ${CORAL}`, borderRadius: 14, background: 'white', font: `900 52px ${SANS}`, color: CORAL, transform: 'rotate(6deg)', letterSpacing: 2}}>GENERIC</div>
      </CameraPush>
    </AbsoluteFill>
  );
};
const Bank = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Background theme="accent"/>
      <CameraPush t={t} from={0} to={3}>
        <BankIllustration t={t} at={0} x={120} y={360} w={520} label="BIG BANK"/>
        <CoinStream t={t} at={0.2} from={[860, 1420]} to={[380, 640]} n={16}/>
        <div style={{position: 'absolute', left: 700, top: 1340, width: 260, height: 220, borderRadius: 30, background: 'linear-gradient(160deg,#2C3E61,#14233C)', boxShadow: '0 30px 60px rgba(0,0,0,.35)'}}>
          <div style={{position: 'absolute', left: 80, top: -40, width: 100, height: 60, borderRadius: '30px 30px 0 0', border: '14px solid #14233C', borderBottom: 'none'}}/>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `900 34px ${SANS}`, color: 'white'}}>YOUR TRIP</div>
        </div>
        <Card3D t={t} at={0.3} x={140} y={1150} w={500} color={CORAL} mark={<Mark size={66} color="white"/>}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1580, textAlign: 'center'}}><span style={{background: NAVY, color: 'white', font: `900 64px ${SANS}`, padding: '6px 24px', letterSpacing: -1.5}}>Monzo doesn’t.</span></div>
      </CameraPush>
    </AbsoluteFill>
  );
};
const S = {slot: Slot, feed: Feed, bank: Bank}[scene];
registerRoot(() => <Composition id="Reel" component={S} durationInFrames={120} fps={30} width={1080} height={1920}/>);
