'use client';

import styles from "./page.module.css";
import roupa1 from '../../public/roupa1.jpg';
import roupa2 from '../../public/roupa2.jpg';
import { useState } from 'react';
import { CardRoupa } from '@/components/CardRoupa';

export default function Home() {

  let imgroupa = '';
  let info = '';
  let tipoRoupa = 'Vestido';

  const [tipoComponenteCard, setTipoComponenteCard] = useState('Roupa');

  const alterarState = () => {
    if (tipoComponenteCard === 'Roupa') {
      setTipoComponenteCard('roupa2');
    } else {
      setTipoComponenteCard('roupa');
    }
  }

  if (tipoComponenteCard === 'Roupa') {
    imgroupa = roupa1;
    info = 'Vestido Preto, com fenda lateral';
    tipoRoupa = 'Vestido';
  } else {
    imgroupa = roupa2;
    info = 'Vestido Preto curto  com sobretudo';
    tipoRoupa = 'Conjunto';
  }



  return (
    <div>
      <CardRoupa/>
    </div>
  );
}
