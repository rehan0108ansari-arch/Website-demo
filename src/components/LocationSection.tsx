import { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { CAFE_INFO, OPENING_HOURS } from '../data/cafeData';

interface LocationSectionProps {
  quotaExceeded: boolean;
}

function CafeMapContent() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <GoogleMap
      defaultCenter={CAFE_INFO.coordinates}
      defaultZoom={16}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={CAFE_INFO.coordinates}
        title={CAFE_INFO.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#3A5F4B"
          borderColor="#2A1C16"
          glyphColor="#FAF7F2"
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-[#2A1C16] max-w-[220px]">
            <p className="font-serif font-semibold text-sm">{CAFE_INFO.name}</p>
            <p className="text-xs text-[#5C4438] mt-0.5">
              {CAFE_INFO.addressLine1}, {CAFE_INFO.addressLine2}
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function LocationSection({ quotaExceeded }: LocationSectionProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const canRenderMap = Boolean(apiKey && !quotaExceeded);

  return (
    <section id="visit" className="py-14 sm:py-20 lg:py-28 bg-[#F3EDE3]/70 border-y border-[#E4D9CB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-xl mb-8 sm:mb-10">
          <p className="text-sm font-medium text-[#3A5F4B] mb-2">Hours &amp; Location</p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#2A1C16] leading-tight">
            Find us under the rain trees on 12th Main.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Hours & Address Card */}
          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#E4D9CB] rounded-2xl p-5 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5 sm:space-y-6">
              <div>
                <div className="flex items-center gap-2 text-sm font-medium text-[#3A5F4B] mb-2">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Address</span>
                </div>
                <p className="text-base font-medium text-[#2A1C16]">
                  {CAFE_INFO.addressLine1}
                </p>
                <p className="text-base text-[#5C4438]">{CAFE_INFO.addressLine2}</p>
                <p className="text-xs text-[#5C4438] mt-1.5">
                  300m from Indiranagar Metro Station · Street parking available
                </p>
              </div>

              <div className="pt-5 border-t border-[#F0E8DC]">
                <div className="flex items-center gap-2 text-sm font-medium text-[#3A5F4B] mb-3">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Opening Hours</span>
                </div>
                <dl className="space-y-2.5 text-sm">
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between gap-4"
                    >
                      <dt className="text-[#5C4438]">{row.days}</dt>
                      <dd className="font-medium text-[#2A1C16] tabular-nums whitespace-nowrap">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-5 border-t border-[#F0E8DC]">
                <div className="flex items-center gap-2 text-sm font-medium text-[#3A5F4B] mb-1.5">
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Cafe Desk</span>
                </div>
                <a
                  href={`tel:${CAFE_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex items-center min-h-[44px] text-base font-medium text-[#2A1C16] hover:text-[#3A5F4B] transition-colors tabular-nums"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#E4D9CB]">
              <a
                href={CAFE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#3A5F4B] text-[#FAF7F2] text-sm font-medium whitespace-nowrap hover:bg-[#2D4C3B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A5F4B]"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#E4D9CB] bg-[#EAE0D2] h-[300px] sm:h-[380px] lg:h-auto lg:min-h-[440px]">
            {canRenderMap ? (
              <APIProvider apiKey={apiKey!} region="IN" language="en">
                <CafeMapContent />
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EDE3] to-[#E6DBC9]">
                <MapPin className="w-8 h-8 text-[#3A5F4B] mb-3" />
                <p className="font-serif text-xl font-semibold text-[#2A1C16] mb-1">
                  {CAFE_INFO.name} · Indiranagar
                </p>
                <p className="text-sm text-[#5C4438] max-w-sm mb-5">
                  {CAFE_INFO.addressLine1}, {CAFE_INFO.addressLine2}
                </p>
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#3A5F4B] text-[#FAF7F2] text-sm font-medium hover:bg-[#2D4C3B] transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
