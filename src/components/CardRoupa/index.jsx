import styles from './CardRoupa.module.css';
import Image from 'next/image';

export function CardRoupa(props) {
    return(
        <div className={styles.card_roupa}>
            <Image src={props.imgroupa} alt="roupa"/>
        </div>
    )
}