import { FloatingWhatsApp } from 'react-floating-whatsapp';
import avatarClinic from '../../assets/logo-main.png'; // O usa "/whatsapp-avatar.png" desde public/

export default function WhatsAppFloat() {
    return (
        <FloatingWhatsApp
            phoneNumber="573102386802"
            accountName="AlfaVital"
            statusMessage="Available"
            chatMessage="Bienvenido a AlfaVital. Reserve su cita o consulte disponibilidad hoy mismo por este canal."
            avatar={avatarClinic}
        />
    );
}


