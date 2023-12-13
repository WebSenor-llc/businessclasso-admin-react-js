import { Page, Text, View, Document, StyleSheet, Image, Font } from "@react-pdf/renderer"
import Hindi from "./images/Mangal.ttf"
import Arial from "./images/Arial.ttf"
import Logo from "./images/NewLogo.png"
import Download from "./images/download.png"

Font.register({ family: 'Arial', src: Arial, });
Font.register({ family: 'Mangal', src: Hindi });

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    section: {
        border: '2px solid #fff',
        padding: 20,
        width: 4 * 72, // 4 inches width
        height: 6 * 72, // 6 inches height
        backgroundColor: '#b00404'
    },
    card: {
        backgroundColor: '#fff',
        width: '100%',
        height: '100%',
        padding: 10,
        borderRadius: 20,
    },
    logo: {
        width: 100,
        margin: '10 auto',
    },
    purchaseText: {
        color: '#b00404',
        fontWeight: 800,
        textAlign: 'center',
        fontSize: 14,
        fontFamily: 'Arial',
    },
    qr_container: {
        margin: '0 auto',
    },
    qr_id: {
        fontSize: 10,
        fontWeight: 800,
        marginTop: '5px'
    },
    qr: {
        width: 100,
        height: 100,
        margin: '10px auto 0px',
    },
    downloadText: {
        color: '#b00404',
        fontWeight: 800,
        textAlign: 'center',
        fontSize: 10,
        marginTop: '10px',
        fontFamily: 'Arial'
    },
    downloadImg: {
        width: 150,
        margin: '10px auto',
    },
    hr: {
        borderBottom: 2
    },
    hindiText: {
        fontSize: 9,
        fontFamily: 'Mangal',
        textAlign: 'center',
        marginTop: 15,
        color: '#080898',
        fontWeight: 'bold',
    }
})

function GenerateQR({ selectedQr }) {

    return (
        <Document>
            <Page size={{ width: 12 * 72, height: 18 * 72 }}>
                <View style={styles.container}>
                    {selectedQr?.map((item, index) => {
                        let qr_src = item?.image_src;
                        return (
                            <View style={styles.section} key={index}>
                                <View style={styles.card}>
                                    <Image source={Logo} style={styles.logo} cache="false" crossOrigin="anonymous" allowDangerousPaths="true" />
                                    <Text style={{ ...styles.purchaseText, lineHeight: '1.2' }}>FOR PURCHASING</Text>
                                    <Text style={{ ...styles.purchaseText, lineHeight: '1.2' }}>&</Text>
                                    <Text style={{ ...styles.purchaseText, lineHeight: '1.2' }}>CASH BACK SCAN QR</Text>
                                    <View style={styles.qr_container}>
                                        <Image source={qr_src} style={styles.qr} />
                                        <Text style={styles.qr_id}>{item?.id} </Text>
                                    </View>
                                    <Text style={styles.downloadText}>DOWNLOAD NOW: BUSINESS CLASSO</Text>
                                    <Image src={Download} style={styles.downloadImg} />
                                    <View style={{ ...styles.hr, marginTop: 10 }}></View>
                                    <View style={{ ...styles.hr, marginTop: 30 }}></View>
                                    <Text style={styles.hindiText}>ऑनलाइन आर्डर के लिए सर्च करें</Text>
                                </View>
                            </View>
                        )
                    })}
                </View>
            </Page>
        </Document>
    )
}

export default GenerateQR