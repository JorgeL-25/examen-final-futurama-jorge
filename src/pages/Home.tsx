import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  IonAvatar,
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonLoading,
  IonPage,
  IonTitle,
  IonToolbar,
  IonText,
} from "@ionic/react";

interface Character {
  id: number;
  name: string;
  gender: string;
  status: string;
  species: string;
  createdAt: string;
  image: string;
}

interface ApiResponse {
  items: Character[];
}

const Home: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const hasFetched = useRef(false);

  const fetchCharacters = async () => {
    // evita llamadas repetidas mientras ya está cargando
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const response = await axios.get<ApiResponse>(
        "https://futuramaapi.com/api/characters",
        {
          params: {
            orderBy: "id",
            orderByDirection: "asc",
            page: 1,
            size: 50,
          },
          timeout: 10000,
        }
      );

      setCharacters(response.data?.items ?? []);
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Error al cargar los personajes";
      setError(message);
      setCharacters([]);
    } finally {
      // IMPORTANTÍSIMO: siempre cierra el loading
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;
    fetchCharacters();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>FUTURMA GUYS</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonLoading isOpen={loading} message="Cargando personajes..." />

        {error && (
          <>
            <IonText color="danger">
              <p>{error}</p>
            </IonText>
            <IonButton expand="block" onClick={fetchCharacters}>
              Reintentar
            </IonButton>
          </>
        )}

        {!loading && !error && characters.length === 0 && (
          <IonText color="medium">
            <p>No hay personajes disponibles</p>
          </IonText>
        )}

        {!loading &&
          !error &&
          characters.map((c) => (
            <IonCard key={c.id}>
              <IonCardContent
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <IonAvatar>
                  <img src={c.image} alt={c.name} />
                </IonAvatar>

                <div>
                  <h2 style={{ margin: 0 }}>{c.name}</h2>
                  <p style={{ margin: "6px 0 0" }}>Género: {c.gender}</p>
                  <p style={{ margin: "4px 0 0" }}>Estado: {c.status}</p>
                </div>
              </IonCardContent>
            </IonCard>
          ))}
      </IonContent>
    </IonPage>
  );
};

export default Home;
