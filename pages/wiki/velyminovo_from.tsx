import Link from 'next/link';
import './wiki.css';
import Image from 'next/image';
import velyminovo from './velyminovo.jpg';

function home_wiki() {
    return(
        <div>
            <h1>Станция Вельяминово</h1>
            <Image 
                src={velyminovo} 
                alt="Станция Вельяминово" 
                style={{
                    width: '100%',
                    maxWidth: '650px',
                    height: 'auto',
                    display: 'block',
                    margin: '20px auto',
                    borderRadius: '12px'
                }}
            />
            <p>Вельяминово — это остановочный пункт (платформа) Павелецкого направления Московской железной дороги в городском округе Ступино Московской области</p>
        </div>
    )
}

export default home_wiki;