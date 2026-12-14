import { onMounted } from 'vue';

const STORAGE_KEY = 'codevs_geo_co_v1';

export const useColombiaGeo = () => {
  const isColombia = useState<boolean>('codevs_is_colombia', () => false);
  const geoChecked = useState<boolean>('codevs_geo_checked', () => false);
  const geoChecking = useState<boolean>('codevs_geo_checking', () => false);

  const detectCountry = async () => {
    if (!import.meta.client || geoChecked.value || geoChecking.value) return;
    geoChecking.value = true;

    try {
      const cached = sessionStorage.getItem(STORAGE_KEY);
      if (cached === '1' || cached === '0') {
        isColombia.value = cached === '1';
        geoChecked.value = true;
        geoChecking.value = false;
        return;
      }

      // 1. Try server-side edge/CDN country headers first
      try {
        const res = await $fetch<{ country: string; isColombia: boolean | null }>('/api/geo');
        if (typeof res?.isColombia === 'boolean') {
          isColombia.value = res.isColombia;
          sessionStorage.setItem(STORAGE_KEY, res.isColombia ? '1' : '0');
          geoChecked.value = true;
          geoChecking.value = false;
          return;
        }
      } catch (_) {}

      // 2. Fallback: public IP country lookup (2.5s timeout)
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 2500);
        const resp = await fetch('https://api.country.is/', { signal: controller.signal });
        clearTimeout(timer);
        if (resp.ok) {
          const data = await resp.json();
          if (data?.country) {
            const isCO = String(data.country).toUpperCase() === 'CO';
            isColombia.value = isCO;
            sessionStorage.setItem(STORAGE_KEY, isCO ? '1' : '0');
            geoChecked.value = true;
            geoChecking.value = false;
            return;
          }
        }
      } catch (_) {}

      // 3. Last-resort fallback: browser timezone
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const isBogota = tz === 'America/Bogota';
      isColombia.value = isBogota;
      sessionStorage.setItem(STORAGE_KEY, isBogota ? '1' : '0');
    } finally {
      geoChecked.value = true;
      geoChecking.value = false;
    }
  };

  onMounted(() => {
    detectCountry();
  });

  return {
    isColombia,
    geoChecked
  };
};
