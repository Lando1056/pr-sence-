// import React, { useState, useEffect } from 'react';


// const Pageback = () => {
//     // 1. On crée un état pour stocker l'utilisateur
//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         // 2. On appelle l'URL de votre contrôleur Symfony
//         // Remplacez l'URL par la vôtre (ex: http://127.0.0.1:8000/)
//         fetch('http://192.168.1.112:8000/acceuil')
//             .then(response => response.json())
//             .then(data => {
//                 setUser(data);
//                 setLoading(false);
//             })
//             .catch(error => {
//                 console.error("Erreur lors de la récupération :", error);
//                 setLoading(false);
//             });
//     }, []);

//     if (loading) return <p>Chargement...</p>;

//     return (
//         <div>
//             <h1>Profil Utilisateur</h1>
//             {user ? (
//                 <p>Bienvenue {user.prenom} {user.nom} !</p>
//             ) : (
//                 <p>Aucune donnée trouvée.</p>
//             )}
//         </div>
//     );
// };

// export default Pageback;