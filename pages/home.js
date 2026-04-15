import React, { useState, useEffect, useMemo, useRef } from "react";
import {
    View,
    Text,
    SafeAreaView,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    FlatList,
    Alert,
    TextInput,
} from "react-native";
import { MaterialIcons } from '@expo/vector-icons';

const HomeScreen = () => {
    // 3. STATE UNTUK JAM DIGITAL
    const [currentTime, setCurrentTime] = useState('Memuat jam...');
    const [isCheckedIn, setIsCheckedIn] = useState(false);

    // Initial Mock Data for history
    const [historyData, setHistoryData] = useState([
        { id: '1', course: 'Web Programming', date: '2026-03-01', status: 'Absent' },
        { id: '2', course: 'Database System', date: '2026-03-02', status: 'Present' },
    ]);

    // LANGKAH 2: Menambahkan State Catatan & Referensi (useRef)
    // 4. STATE & REF UNTUK CATATAN (Baru)
    const [note, setNote] = useState('');
    const noteInputRef = useRef(null); // Membuat "kait" kosong untuk UI

    // Effect for digital clock
    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // LANGKAH 3: Menghitung Statistik dengan useMemo
    // 5. OPTIMASI KOMPUTASI DENGAN useMemo
    const attendanceStats = useMemo(() => {
        // Teks ini hanya akan tercetak di terminal HANYA jika historyData bertambah,
        // BUKAN setiap detik saat jam berubah!
        console.log("Menghitung ulang statistik kehadiran...");

        const presentCount = historyData.filter((item) => item.status === 'Present').length;
        const absentCount = historyData.filter((item) => item.status === 'Absent').length;

        return { totalPresent: presentCount, totalAbsent: absentCount };
    }, [historyData]); // Dependency: Hanya hitung ulang kalau 'historyData' berubah

    // LANGKAH 4: Memodifikasi Logika Check-In (Menggunakan useRef)
    const handleCheckIn = () => {
        if (isCheckedIn) {
            Alert.alert("Perhatian", "Anda sudah melakukan Check In.");
            return;
        }

        // Validasi Catatan menggunakan useRef
        if (note.trim() === '') {
            Alert.alert("Peringatan", "Catatan kehadiran wajib diisi!");
            noteInputRef.current.focus(); // Sihir useRef: Memaksa kursor pindah ke input
            return;
        }

        const newAttendance = {
            id: Date.now().toString(),
            course: "Mobile Programming",
            date: new Date().toLocaleDateString('id-ID'),
            status: "Present",
        };

        setHistoryData([newAttendance, ...historyData]);
        setIsCheckedIn(true);
        Alert.alert("Sukses", `Berhasil Check In pada pukul ${currentTime}`);
    };

    const renderHistoryItem = ({ item }) => (
        <View style={styles.historyItem}>
            <View>
                <Text style={styles.historyCourse}>{item.course}</Text>
                <Text style={styles.historyDate}>{item.date}</Text>
            </View>
            <Text style={[styles.historyStatus, { color: item.status === 'Present' ? 'green' : 'red' }]}>
                {item.status}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView>
                {/* Header Section */}
                <View style={styles.header}>
                    <Text style={styles.title}>Attendance App</Text>
                    <Text style={styles.time}>{currentTime}</Text>
                </View>

                {/* Profile Section */}
                <View style={styles.profileCard}>
                    <MaterialIcons name="account-circle" size={60} color="#ccc" />
                    <View style={{ marginLeft: 15 }}>
                        <Text style={styles.profileName}>Zaky Auliya Nugroho</Text>
                        <Text style={styles.profileInfo}>NIM : 0920240029</Text>
                        <Text style={styles.profileInfo}>Class : TRPL-2B</Text>
                    </View>
                </View>

                {/* LANGKAH 5: Memperbarui Antarmuka - Today's Class Section */}
                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Today's Class</Text>
                    <Text style={styles.courseName}>Mobile Programming</Text>
                    <Text style={styles.courseTime}>08:00 - 10:00</Text>
                    <Text style={styles.courseLocation}>Lab 3</Text>

                    {/* Fitur Baru: Kolom Input Catatan dengan useRef */}
                    {!isCheckedIn && (
                        <TextInput
                            ref={noteInputRef} // Menempelkan referensi ke elemen ini
                            style={styles.inputCatatan}
                            placeholder="Tulis catatan (cth: Hadir lab)"
                            value={note}
                            onChangeText={setNote}
                        />
                    )}

                    <TouchableOpacity
                        style={[styles.button, isCheckedIn ? styles.buttonDisabled : styles.buttonActive]}
                        onPress={handleCheckIn}
                        disabled={isCheckedIn}
                    >
                        <Text style={styles.buttonText}>
                            {isCheckedIn ? "CHECKED IN" : "CHECK IN"}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Fitur Baru: Statistik Kehadiran (Hasil useMemo) */}
                <View style={styles.statsCard}>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>{attendanceStats.totalPresent}</Text>
                        <Text style={styles.statLabel}>Total Present</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={[styles.statNumber, { color: 'red' }]}>{attendanceStats.totalAbsent}</Text>
                        <Text style={styles.statLabel}>Total Absent</Text>
                    </View>
                </View>

                {/* Attendance History Section */}
                <View style={styles.classCard}>
                    <Text style={styles.subtitle}>Attendance History</Text>
                    <FlatList
                        data={historyData}
                        keyExtractor={(item) => item.id}
                        renderItem={renderHistoryItem}
                        scrollEnabled={false} // Disable scrolling within ScrollView
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, marginTop: 10 },
    title: { fontSize: 20, fontWeight: 'bold' },
    time: { fontSize: 16, color: '#4a90e2', fontWeight: 'bold' },
    profileCard: {
        flexDirection: 'row',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: 'center',
        elevation: 2,
        borderWidth: 1,
        borderColor: '#eee'
    },
    profileName: { fontSize: 16, fontWeight: 'bold' },
    profileInfo: { fontSize: 13, color: 'gray' },
    classCard: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#eee'
    },
    subtitle: { fontWeight: 'bold', fontSize: 16, marginBottom: 10 },
    courseName: { fontSize: 15, fontWeight: '500' },
    courseTime: { color: 'gray', fontSize: 14 },
    courseLocation: { color: 'gray', fontSize: 14, marginBottom: 5 },
    button: { padding: 15, borderRadius: 8, marginTop: 15, alignItems: 'center' },
    buttonActive: { backgroundColor: '#4a90e2' },
    buttonDisabled: { backgroundColor: '#adc6ff' },
    buttonText: { color: 'white', fontWeight: 'bold' },
    historyItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0'
    },
    historyCourse: { fontWeight: '500', fontSize: 14 },
    historyDate: { fontSize: 12, color: 'gray' },
    historyStatus: { fontWeight: 'bold' },

    // LANGKAH 6: Tambahan Styling Akhir
    inputCatatan: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginTop: 15,
        backgroundColor: '#fafafa',
    },
    statsCard: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#eee'
    },
    statBox: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'green',
    },
    statLabel: {
        fontSize: 14,
        color: 'gray',
    },
});

export default HomeScreen;