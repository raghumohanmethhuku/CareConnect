const calculateDistance = (
    userLat,
    userLon,
    hospitalLat,
    hospitalLon
) => {

    const R = 6371;

    const dLat = (hospitalLat - userLat) * (Math.PI / 180);
    const dLon = (hospitalLon - userLon) * (Math.PI / 180);

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(userLat * Math.PI / 180) *
        Math.cos(hospitalLat * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance = R * c;

    return Number(distance.toFixed(1));
};

export default calculateDistance;