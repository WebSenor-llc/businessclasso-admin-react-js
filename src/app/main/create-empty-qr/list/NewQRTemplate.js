import { Page, Document, Image, StyleSheet, View, } from "@react-pdf/renderer"
import TempBackground from "./images/temp-background.png"

const styles = StyleSheet.create({
    page: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
    },
    container: {
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    template: {
        width: 4 * 72, // 4 inches width
        height: 6 * 72, // 6 inches height
        position: 'relative',
        border: "0.1px solid lightgray"
    },
    backgroundImage: {
        width: '100%',
        height: '100%',
    },
    QRImg: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-70%, -40%)', // Center the image precisely
        height: 2 * 72,
        width: 2 * 72,
    },
});

function NewQRTemplate({ selectedQr }) {
    return (
        <Document>
            <Page size={{ width: 12 * 72, height: 18 * 72 }} style={styles.page}>
                <View style={styles.container}>
                    {selectedQr?.map((item, index) => {
                        let qr_src = item?.image_src;
                        return (
                            <View key={index} style={styles.template}>
                                <Image src={TempBackground} style={styles.backgroundImage} />
                                <Image src={qr_src} style={styles.QRImg} />
                            </View>
                        )
                    })}
                </View>
            </Page>
        </Document>
    )
}

export default NewQRTemplate