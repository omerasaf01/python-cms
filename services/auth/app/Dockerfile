# ====================================================================
# STAGE 1: Bağımlılıkların Kurulması (Builder)
# ====================================================================
FROM python:3.14-slim AS builder

# Ortam değişkenlerini ayarlayın
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# UV'yi kurun
RUN pip install uv

# Çalışma dizinini ayarlayın
WORKDIR /app

# pyproject.toml dosyasını kopyalayın
COPY pyproject.toml ./

# KRİTİK DÜZELTME: PostgreSQL derleme bağımlılıklarını kurun
# libpq-dev: PostgreSQL client kütüphaneleri ve başlık dosyaları (pg_config'i sağlar)
# gcc: C derleyicisi
# python3-dev: Python başlık dosyaları
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        gcc \
        python3-dev \
        libpq-dev \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# KRİTİK ADIM 1: UV kullanarak sanal ortamı oluşturun
# .venv adında bir sanal ortam oluşturulur
RUN uv venv

# KRİTİK ADIM 2: Sanal ortamı etkinleştirin ve bağımlılıkları kurun.
# pyproject.toml'daki bağımlılıkları (ve uvicorn'u) kurar.
# .venv/bin/uv'yi doğrudan çağırmak, sanal ortamı etkinleştirir.
RUN uv sync

# ====================================================================
# STAGE 2: Nihai İmaj (Runtime)
# ====================================================================
FROM python:3.14-slim AS runtime

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        libpq-dev \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Ortam değişkenlerini ayarlayın
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
ENV APP_HOME /app
WORKDIR $APP_HOME

# Builder aşamasından sanal ortamı kopyalayın
# Bu, tüm kurulu bağımlılıkları içerir.
COPY --from=builder /app/.venv $APP_HOME/.venv

# Uygulama kodunu kopyalayın
COPY . $APP_HOME

# Uvicorn Çalıştırma Komutunu Belirleyin
ENV PORT 8000

# KRİTİK ADIM: Sanal ortam içindeki python yorumlayıcısı ile main.py'yi çalıştırın.
# Bu, tüm bağımlılıkların doğru PATH'te olmasını sağlar.
CMD ["/app/.venv/bin/python", "main.py"]

EXPOSE 8000