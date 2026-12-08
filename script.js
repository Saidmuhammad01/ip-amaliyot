const ip = document.getElementById('ip')
const manzil = document.getElementById('manzil')
const davlat = document.getElementById('davlat')
const provayder = document.getElementById('pro')
const map = document.getElementById('map')

function showMap(lat, lon, zoom) {
    map.src = `https://maps.google.com/maps?q=${lat},${lon}&z=${zoom}&output=embed`
}

async function getIpInfo() {
    let ipLat, ipLon

    try {
        const res = await fetch('http://ip-api.com/json/')
        const data = await res.json()

        if (data.status !== 'success') {
            throw new Error(data.message)
        }

        ip.textContent = data.query
        manzil.textContent = data.city
        davlat.textContent = data.country
        provayder.textContent = data.isp

        ipLat = data.lat
        ipLon = data.lon
    } catch (error) {
        console.error('Xatolik:', error)
    }

    getExactLocation(ipLat, ipLon)
}

function getExactLocation(ipLat, ipLon) {
    if (!navigator.geolocation) {
        if (ipLat) showMap(ipLat, ipLon, 14)
        return
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude, accuracy } = pos.coords
            console.log(`Aniqlik: ${Math.round(accuracy)} metr`)
            showMap(latitude, longitude, 17)
        },
        (err) => {
            console.error('Geolocation xatosi:', err.message)
            if (ipLat) showMap(ipLat, ipLon, 14)
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    )
}

getIpInfo()