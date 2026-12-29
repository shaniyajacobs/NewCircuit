import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebaseConfig';
import { doc, getDoc, onSnapshot, collection, query, where, getDocs } from 'firebase/firestore';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { IoChevronBack } from 'react-icons/io5';

/* Name format: "First L." — matches the rest of the app */
const formatName = (data) => {
  if (!data) return 'Your connection';
  if (data.firstName) {
    return `${data.firstName}${data.lastName ? ' ' + data.lastName.trim().charAt(0).toUpperCase() + '.' : ''}`;
  }
  if (data.userName) {
    const p = data.userName.trim().split(' ');
    return p.length > 1 ? `${p[0]} ${p[1].charAt(0).toUpperCase()}.` : data.userName;
  }
  return data.displayName || 'Your connection';
};

const EventLobby = () => {
  const { eventId, attendeeId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [event, setEvent] = useState(null);
  const [roundStartTimes, setRoundStartTimes] = useState([]);
  const [roundAssignments, setRoundAssignments] = useState({});
  const [partners, setPartners] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [timeOffset, setTimeOffset] = useState(0);
  const [attendeeDocId, setAttendeeDocId] = useState(null);
  const intervalRef = useRef();

  const getTimestampMillis = (ts) => {
    if (typeof ts === 'number') return ts;
    if (ts && typeof ts.toMillis === 'function') return ts.toMillis();
    return 0;
  };

  // Sync with Server Time
  useEffect(() => {
    const fetchTime = async () => {
      try {
        const func = httpsCallable(getFunctions(), 'getServerTime');
        const res = await func();
        setTimeOffset(res.data - Date.now());
      } catch (err) {
        console.warn("Server time sync failed:", err);
      }
    };
    fetchTime();
  }, []);

  useEffect(() => {
    if (!eventId || !attendeeId) {
      setError('Missing event or attendee information.');
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const eventRef = doc(db, 'events', eventId);
        const unsubEvent = onSnapshot(eventRef, (eventSnap) => {
          if (eventSnap.exists()) {
            const eventData = eventSnap.data();
            setEvent(eventData);
            setRoundStartTimes(eventData.roundStartTimes || []);
          }
        });
        window.__unsubscribeLobbyEvent = unsubEvent;

        const attendeeRef = doc(db, 'events', eventId, 'signedUpUsers', attendeeId);
        const attendeeSnap = await getDoc(attendeeRef);

        if (!attendeeSnap.exists()) {
          setError('Attendee not found.');
          setLoading(false);
          return;
        }

        const attendeeData = attendeeSnap.data();
        setAttendeeDocId(attendeeSnap.id);
        setRoundAssignments(attendeeData.roundAssignments || {});

        const unsubscribe = onSnapshot(
          collection(db, 'events', eventId, 'signedUpUsers'),
          (snapshot) => {
            const map = {};
            snapshot.forEach((doc) => {
              const data = doc.data();
              const rawFirst = data.firstName === 'undefined' ? '' : data.firstName;
              const rawLast = data.lastName === 'undefined' ? '' : data.lastName;
              map[doc.id] = {
                firstName: rawFirst || data.userName?.split(' ')[0] || 'Guest',
                lastName: rawLast || data.userName?.split(' ')[1] || '',
                outfitDescription: data.outfitDescription || '',
              };
            });
            setPartners(map);
          },
          (err) => {
            console.error('Listener error:', err);
          }
        );
        window.__unsubscribeLobby = unsubscribe;
        setLoading(false);
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message);
        setLoading(false);
      }
    };
    fetchData();

    return () => {
      if (window.__unsubscribeLobby) window.__unsubscribeLobby();
      if (window.__unsubscribeLobbyEvent) window.__unsubscribeLobbyEvent();
      clearInterval(intervalRef.current);
    };
  }, [eventId, attendeeId]);

  // Timer → navigate to Event Night when the first connection begins
  useEffect(() => {
    if (!event) return;

    const updateTimer = () => {
      const now = Date.now() + timeOffset;
      let targetTime = 0;

      if (roundStartTimes.length > 0) {
        targetTime = getTimestampMillis(roundStartTimes[0]);
      } else if (event.startTime) {
        targetTime = event.startTime.toMillis
          ? event.startTime.toMillis()
          : new Date(event.startTime).getTime();
      }

      if (targetTime > 0) {
        const diff = targetTime - now;
        if (diff <= 0) {
          navigate(`/event/${eventId}/night/${attendeeId}`);
          return;
        }
        setTimeLeft(Math.floor(diff / 1000));
      }
    };

    updateTimer();
    intervalRef.current = setInterval(updateTimer, 1000);
    return () => clearInterval(intervalRef.current);
  }, [roundStartTimes, event, navigate, eventId, attendeeId, timeOffset]);

  // Force redirect if the event has already started (late joiners)
  useEffect(() => {
    if (roundStartTimes.length === 0) return;
    const firstStart = getTimestampMillis(roundStartTimes[0]);
    const now = Date.now() + timeOffset;
    if (now >= firstStart) {
      navigate(`/event/${eventId}/night/${attendeeId}`);
    }
  }, [roundStartTimes, navigate, eventId, attendeeId, timeOffset]);

  const renderConnections = () => {
    const rounds = Object.keys(roundAssignments).sort(
      (a, b) => parseInt(a.replace('round', '')) - parseInt(b.replace('round', ''))
    );
    if (rounds.length === 0) {
      return (
        <p className="text-gray-500 text-center py-4 text-[14px]">
          No connection assignments yet. Please contact the host.
        </p>
      );
    }
    return (
      <div className="flex flex-col gap-3">
        {rounds.map((roundKey, index) => {
          const actualRoundNum = parseInt(roundKey.replace('round', ''));
          const connectionNum = index + 1;
          const partnerId = roundAssignments[roundKey];
          const partner = partners[partnerId] || {
            firstName: 'Unknown',
            lastName: '',
            outfitDescription: '',
          };
          const displayName = formatName(partner);

          const startTs = roundStartTimes[actualRoundNum - 1];
          const startTimeStr = startTs
            ? new Date(getTimestampMillis(startTs)).toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
              })
            : '';

          return (
            <div
              key={roundKey}
              className="bg-white rounded-xl border border-[#EAE4D2] p-4 shadow-[0_1px_2px_rgba(33,31,32,0.04)]"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A8377] mb-1">
                Connection {connectionNum}{startTimeStr ? ` · ${startTimeStr}` : ''}
              </p>
              <p className="text-[16px] font-semibold text-[#211F20] mb-1">
                {displayName}
              </p>
              <p className="text-[13px] text-[#55514C]">
                Wearing: {partner.outfitDescription || '—'}
              </p>
            </div>
          );
        })}
      </div>
    );
  };

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;
  if (!event) return null;

  return (
    <div className="min-h-screen bg-[#F7F5EF] flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Back to dashboard */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 inline-flex items-center gap-1 text-[14px] font-medium text-[#211F20] hover:opacity-70"
        >
          <IoChevronBack size={18} />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#211F20] flex items-center justify-center gap-2">
            <span aria-hidden="true">⚡</span>
            <span>You&rsquo;re Checked In!</span>
          </h2>
          <p className="mt-1 text-[15px] font-medium text-[#211F20]">
            {event.title && event.title.trim() ? event.title.trim() : 'Venue'}
          </p>
          <p className="text-[14px] text-[#55514C]">
            {event.location || event.city || ''}
          </p>
        </div>

        {/* Timer */}
        <div className="text-center mt-8 mb-3">
          <div className="text-[64px] sm:text-[76px] font-extrabold tabular-nums leading-none tracking-[-0.04em] text-[#211F20]">
            {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:
            {String(timeLeft % 60).padStart(2, '0')}
          </div>
          <p className="mt-2 text-[14px] text-[#55514C]">Until your first connection</p>
        </div>

        <p className="text-center text-[14px] text-[#55514C] mt-2 mb-8">
          Grab a drink, get comfortable, and get ready to meet someone new.
        </p>

        {/* Schedule */}
        <div className="mt-6">
          <h3 className="text-[16px] font-semibold text-[#211F20] mb-3">
            Your Connection Schedule
          </h3>
          {renderConnections()}
        </div>

        {/* Footer note */}
        <p className="mt-8 mb-8 text-center text-[13px] leading-relaxed text-[#55514C]">
          When the countdown reaches zero, use the outfit description to find your first connection. It&rsquo;s time to say hello! ⚡
        </p>
      </div>
    </div>
  );
};

export default EventLobby;