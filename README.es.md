<p align="center"><img src="images/icon.png" width="150" alt="Deye Inverter Card icon"></p>

# Deye Inverter Card

[English](README.md) · **Español**

La pantalla táctil de tu inversor híbrido Deye en una tarjeta de Home Assistant: el flujo de energía animado, las pantallas de detalle, los gráficos de energía y los menús de ajustes, colocados como en el inversor.

<p align="center"><img src="images/main.jpg" width="640" alt="Pantalla principal con el flujo de energía"></p>

- **Eliges tu inversor y funciona.** Las entidades se encuentran solas a partir del dispositivo.
- **Consulta y cambia ajustes** en las mismas pantallas que ya conoces. No se envía nada hasta que pulsas ✔.
- **Gráficos de energía** de día, mes, año y total, con las estadísticas de Home Assistant.
- **Un solo archivo JavaScript**, sin dependencias. En español e inglés.

Las capturas están en inglés. La tarjeta sale en español si tu Home Assistant está en español.

## Contenido

- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Primeros pasos](#primeros-pasos)
- [Cómo se usa](#cómo-se-usa)
- [Qué se puede cambiar en cada pantalla](#qué-se-puede-cambiar-en-cada-pantalla)
- [Opciones](#opciones)
- [Fondos](#fondos)
- [Problemas frecuentes](#problemas-frecuentes)

## Requisitos

- Home Assistant 2024.11 o posterior.
- Un inversor híbrido Deye que ya esté en Home Assistant. La tarjeta no habla con el inversor: usa las entidades de tu integración.

Está hecha para [ha-solarman](https://github.com/davidrapan/ha-solarman) y probada con un **híbrido monofásico de baja tensión (SG0\*LP1, 3 MPPT)** con su perfil `deye_hybrid`. Otros modelos Deye y otras integraciones (Modbus YAML, ESPHome, MQTT…) pueden funcionar si [asignas las entidades](#otras-integraciones), pero no están probados. Los híbridos trifásicos (perfil `deye_p3` de ha-solarman) y los de fase partida muestran cada fase en las pantallas de Red y Consumo; la pantalla principal muestra los totales. Lo trifásico solo está probado en simulación.

## Instalación

### Marketplace (Home Assistant 2026.11 o posterior)

El [Marketplace](https://www.home-assistant.io/integrations/marketplace/) viene incluido en Home Assistant y sustituye a HACS.

1. Ajustes → **Marketplace** → **Añadir desde enlace** (arriba a la derecha).
2. En **Enlace de GitHub**, pega `https://github.com/Xusespro/deye-inverter-card` y pulsa **Añadir**. Si te pide el tipo, elige **Panel de control**. La primera vez puede pedirte que conectes una cuenta de GitHub.
3. Abre **Deye Inverter Card**, pulsa **Instalar** y recarga el navegador.

Si ya instalaste la tarjeta con HACS, al actualizar Home Assistant pasa sola al Marketplace.

### HACS (Home Assistant 2026.10 o anterior)

[![Abrir en HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Xusespro&repository=deye-inverter-card&category=plugin)

O a mano:

1. HACS → ⋮ → **Repositorios personalizados**.
2. Pega `https://github.com/Xusespro/deye-inverter-card` y elige el tipo **Dashboard** (Panel de control).
3. Abre **Deye Inverter Card**, pulsa **Descargar** y recarga el navegador.

### Manual

1. Copia [`deye-inverter-card.js`](deye-inverter-card.js) en `config/www/`.
2. Ajustes → Paneles de control → ⋮ → **Recursos** → **Añadir recurso**: URL `/local/deye-inverter-card.js`, tipo **Módulo JavaScript**.
3. Recarga el navegador.

## Primeros pasos

1. Edita tu panel → **Añadir tarjeta** → **Deye Inverter Card**.
2. Elige tu **inversor** y su **potencia** (la escala de los relojes).
3. Compara los valores con la pantalla del inversor. Si alguno sale diez veces más pequeño, activa su casilla en **Multiplicadores ×10**.

Lo mismo en YAML:

```yaml
type: custom:deye-inverter-card
device_id: ID_DE_TU_DISPOSITIVO   # es más fácil elegirlo en el editor visual
inverter_power: "6"
```

## Cómo se usa

| Dónde | Un toque | Mantener pulsado |
| --- | --- | --- |
| Reloj solar, de red, batería o consumo | Abre su pantalla de detalle | Abre su historial en Home Assistant |
| Círculo ON/OFF | Abre la pantalla Estado | Abre el interruptor del inversor |
| Microinversor o generador | Abre su pantalla: potencia, hoy, total, tensión y frecuencia | Abre su historial en Home Assistant |
| Engranaje | Abre Configuración del sistema | – |

Los puntos verdes se mueven con la energía, siempre a la misma velocidad, y la flecha indica hacia dónde va. Si cae la red, su línea muestra una ✕ roja y el reloj pone **SIN RED**.

Si tienes un microinversor (arriba) o un generador (abajo) en el puerto GEN, solo aparecen mientras dan potencia. Junto al generador, **Señal on/off** es la casilla *Gen Signal* de Ajustes de batería. La tarjeta lee las entidades `generator_*`, o las `microinverter_*` si tu integración las tiene. En modo microinversor también usa `generator_*`, que es como ha-solarman llama a lo que entra por el puerto GEN.

| Generador | Microinversor |
| --- | --- |
| <img src="images/generator.jpg" width="400" alt="Generador en el flujo de energía"> | <img src="images/microinverter.jpg" width="400" alt="Microinversor en el flujo de energía"> |

| Sin red | Estado |
| --- | --- |
| <img src="images/offgrid.jpg" width="400" alt="Aviso de red caída"> | <img src="images/status.jpg" width="400" alt="Pantalla Estado"> |
| **Solar** | **Gráfico de energía** |
| <img src="images/solar.jpg" width="400" alt="Pantalla Solar"> | <img src="images/chart.jpg" width="400" alt="Gráfico de producción solar"> |

En los menús de ajustes:

- **⬆ ⬇** cambian de página.
- **✔** guarda todos los cambios pendientes, que salen con un borde ámbar.
- **✖** vuelve a Configuración del sistema y descarta lo que no hayas guardado.

> [!WARNING]
> Al pulsar ✔ se escriben ajustes reales en tu inversor. Cambia solo lo que entiendas y comprueba el resultado en el inversor. Usa la tarjeta bajo tu responsabilidad.

## Qué se puede cambiar en cada pantalla

- ✅ **Editable**: se puede cambiar desde la tarjeta.
- 👁️ **Solo lectura**: muestra el valor, pero no se puede cambiar.
- ⬜ **En gris**: ha-solarman no tiene una entidad para ese ajuste. Cámbialo en el propio inversor.
- 📝 **Se guarda en la tarjeta**: se puede editar, pero ✔ solo lo guarda en la configuración de la tarjeta. El inversor no cambia. En pantalla lleva un `*`.

Las tablas son para ha-solarman con el perfil `deye_hybrid`. Con otra integración, un ajuste solo es editable si existe su entidad.

<p align="center"><img src="images/menu.jpg" width="480" alt="Menú de configuración"></p>

### Pantallas de información

| Red | Batería |
| --- | --- |
| <img src="images/grid.jpg" width="400" alt="Pantalla de red"> | <img src="images/battery.jpg" width="400" alt="Pantalla de batería"> |

En los trifásicos y los de fase partida, Red y Consumo muestran voltaje, corriente y potencia de cada fase:

<p align="center"><img src="images/grid-3phase.jpg" width="400" alt="Pantalla de red de un inversor trifásico"></p>

Estado, Solar, Red, Batería, Li-BMS, Consumo e Info. equipo son 👁️ de solo lectura. Los datos que no da tu integración se ocultan o salen como `--`; por ejemplo, la mayoría de valores de Li-BMS necesitan una integración que los dé.

### Ajustes de batería

<img src="images/battery-setting.jpg" width="480" alt="Ajustes de batería">

| Página | ✅ Editable | ⬜ En gris |
| --- | --- | --- |
| Modo bat. | Modo de batería (litio, usar V, usar %, sin batería), capacidad, máx. A de carga y de descarga, activar batería | Sin carga flotación |
| Bat. 2 | Carga desde generador y desde red: inicio (% o V), corriente, carga Gen, carga red, señal Gen, señal red | Forzar Gen |
| Bat. 3 | Modo litio (protocolo del BMS), apagado, batería baja, reinicio (% o V) | – |

### Modo de trabajo

| Modo 1 | Modo 2 |
| --- | --- |
| <img src="images/work-mode-1.jpg" width="400" alt="Modo de trabajo 1"> | <img src="images/work-mode-2.jpg" width="400" alt="Modo de trabajo 2, horario de uso"> |

| Página | ✅ Editable | 👁️ Solo lectura |
| --- | --- | --- |
| Modo 1 | Prioridad venta / Exportación cero a carga / Exportación cero a CT, venta solar, máx. venta, potencia de exportación cero, prioridad batería o consumo, recorte de picos de red y su potencia | **Máx. solar**: informativo. El número se pone en las opciones de la tarjeta y nunca cambia el inversor |
| Modo 2 | Horario de uso y sus seis tramos: carga red, carga Gen, hora, potencia, batería (% o V) | – |
| Modo 3 | Días de la semana. ha-solarman solo acepta ciertas combinaciones (días sueltos, laborables, fin de semana, semana entera o semana entera menos un día); la tarjeta avisa si la tuya no existe | – |

Cada tramo acaba cuando empieza el siguiente, así que al cambiar una hora de fin cambia también el inicio del siguiente.

### Ajustes de red

<img src="images/grid-setting.jpg" width="480" alt="Ajustes de red, bloqueados">

👁️ Las siete páginas están **bloqueadas**, como en el inversor: son protecciones de la normativa de red.

- La frecuencia de red (50/60 Hz) y los límites de frecuencia y voltaje de *Conexión normal* se leen en directo de Home Assistant.
- ✅ Para cambiarlos, marca **Desbloquear ajustes** y escribe la contraseña de instalador del inversor (`7777`). Al salir de la pantalla se vuelve a bloquear. Solo se pueden cambiar esos valores; el resto sigue bloqueado.
- Lo demás muestra `--` hasta que copies tus valores en la tarjeta. Mira [Valores de Ajustes de red](#valores-de-ajustes-de-red).

### Uso puerto Gen

<img src="images/gen-port.jpg" width="480" alt="Uso puerto Gen">

| Ajuste | Estado |
| --- | --- |
| Modo: entrada generador, salida SmartLoad, entrada microinversor | ✅ Editable |
| Potencia nominal | ✅ Editable en modo generador |
| Potencia (SmartLoad) | ✅ Editable en modo SmartLoad, hasta 8000 W. Si el inversor tiene más, ha-solarman lo da como desconocido y la tarjeta muestra `--` |
| ON / OFF (% o V) | ✅ Editable en los modos SmartLoad y microinversor |
| GEN conectado a red, Siempre ON con red | ✅ Editable |
| Acople AC lado red y lado carga | 📝 Se guarda en la tarjeta. Parte de lo que lee del inversor. ha-solarman puede activarlos, pero no volver a desactivarlos, así que la tarjeta nunca los escribe |
| Apagar al caer la red, Frec. alta acople AC | 📝 Se guarda en la tarjeta. ✅ Editable si tu integración tiene su entidad |

Cómo se guardan: [Valores de Uso puerto Gen](#valores-de-uso-puerto-gen).

### Ajustes básicos

| Ajuste | Estado |
| --- | --- |
| Año, mes, día, hora, minuto | ✅ Editable si la entidad **Date & Time** del inversor está activada en Home Assistant |
| Sinc. hora, pitido, atenuar, 24 horas, reset de fábrica, bloquear cambios | ⬜ En gris |

### Funciones avanzadas

<img src="images/advanced-function.jpg" width="480" alt="Funciones avanzadas">

| Página | ✅ Editable | 👁️ Solo lectura | ⬜ En gris |
| --- | --- | --- | --- |
| Func. 1 | Recorte de picos Gen | – | Fallo de arco solar, borrar fallo de arco, autotest, DRM, señal modo isla, parar si error BMS, retardo backup, relación CT, informe CEI 0-21 |
| Paral. 3 | – | Modbus SN, medidor externo para CT | Paralelo, maestro/esclavo, fases, tipo de medidor, medidor 2 |
| Func. 4 | Límite de exportación, límite de importación | – | ATS, límite de salida AC, modo silencioso, bajo consumo, escaneo multipunto MPPT |

El *límite de exportación* es el mismo ajuste que *Máx. venta*, y el *límite de importación* es el mismo que la potencia de *Recorte picos red*. Al cambiar uno cambia el otro.

El *medidor externo para CT* es de solo lectura porque ha-solarman, al cambiarlo, sobrescribiría el ajuste de acople AC.

## Opciones

Todo está en el editor visual, salvo lo marcado como *solo YAML*.

| Opción | Por defecto | Descripción |
| --- | --- | --- |
| `device_id` | – | Tu inversor. |
| `integration` | detectada | Integración con la que se filtra la lista de inversores. `_none` = sin dispositivo, usar `prefix`. |
| `prefix` | – | Prefijo de las entidades si no hay dispositivo. Con `deye`, busca `sensor.deye_pv_power`, etc. |
| `language` | `auto` | `auto`, `en` o `es`. |
| `inverter_power` | `6` | Potencia nominal en kW: el tope de los relojes. |
| `mppt` | `auto` | Número de entradas PV en la pantalla Solar. |
| `model` | del dispositivo | Modelo que sale en Info. equipo, por ejemplo `SG05LP1`. |
| `max_solar_power` | de la integración | Vatios que salen en Máx. solar. Solo visual. |
| `x10_grid`, `x10_load`, `x10_battery`, `x10_battery_current` | `false` | Multiplica esa lectura por diez. |
| `background` | `default` | `default`, `dark_night`, `dark_carbon`, `dark_purple`, `dark_green` o `transparent`. |
| `main_background`, `setup_background` | – | Tu propio fondo CSS para la pantalla principal y los menús. |
| `grid_values` | – | Valores de las pantallas de Ajustes de red. Solo visual. |
| `gen_values` | – | Ajustes de Uso puerto Gen que solo se cambian en la pantalla del inversor. Se guardan desde la tarjeta con ✔. Solo visual. |
| `entities` | detectadas | Sustituye entidades sueltas. |
| `max_pv`, `max_grid`, `max_battery`, `max_load` | `inverter_power` | Escala propia de cada reloj, en kW. *Solo YAML.* |
| `invert_grid`, `invert_battery` | `false` | Cambia el signo. La tarjeta espera red + = compra y batería + = descarga. *Solo YAML.* |
| `flow_threshold` | `10` | Por debajo de estos vatios, el flujo se muestra parado. *Solo YAML.* |

### Valores de Ajustes de red

La mayoría de ajustes de red no llegan a Home Assistant, así que puedes copiarlos del inversor como referencia. En el editor, abre **Ajustes de red (solo visual)** y pega tus valores:

```yaml
general:
  mode: General Standard
  frequency: 50
  output_voltage: 230
  type: 1        # 1 = monofásica, 2 = 120/240 V fase partida, 3 = 120/208 V trifásica
connect:
  ramp: 60
  re_ramp: 60
  re_time: 60
```

Todas las claves están en [`examples/grid_values.yaml`](examples/grid_values.yaml). Lo que no pongas sale como `--`.

### Valores de Uso puerto Gen

En Uso puerto Gen, los ajustes con `*` no se pueden cambiar desde Home Assistant. Aun así puedes editarlos, para que la tarjeta muestre lo que tienes en el inversor. Al pulsar ✔, la tarjeta los guarda en su propia configuración como `gen_values`. Al inversor no se envía nada.

Para guardar hace falta una cuenta de administrador y un panel editado desde la interfaz. En un panel en YAML, escríbelos a mano:

```yaml
gen_values:
  ac_grid: true        # Acople AC lado red
  ac_load: false       # Acople AC lado carga
  off_grid_off: false  # Apagar al caer la red
  ac_freq_high: 52     # Frec. alta acople AC, Hz
```

### Otras integraciones

La tarjeta busca cada dato por su nombre en ha-solarman. Si los tuyos se llaman de otra forma, abre **Entidades (avanzado)** en el editor: cada campo dice qué entidad ha encontrado y puedes elegir otra. Ahí también puedes asignar muchos de los ajustes en gris, si tienes una entidad para ellos.

Sin dispositivo, por ejemplo con Modbus en YAML:

```yaml
type: custom:deye-inverter-card
integration: _none
prefix: deye
inverter_power: "8"
entities:
  sensor.grid_power: sensor.potencia_de_mi_medidor
  sensor.battery: sensor.soc_de_mi_bateria
```

## Fondos

<img src="images/dark-themes.jpg" width="640" alt="Los cuatro fondos oscuros: azul noche, carbón, violeta y verde bosque">

Azul noche, carbón, violeta y verde bosque. También hay un modo transparente que sigue el tema de Home Assistant.

## Problemas frecuentes

**"Custom element doesn't exist: deye-inverter-card"**: recarga el navegador sin caché (Ctrl + F5). En la app del móvil, ciérrala del todo y vuelve a abrirla.

**Red, consumo o batería salen diez veces más pequeños**: algunos modelos los dan divididos entre diez. Activa su casilla en **Multiplicadores ×10**.

**La flecha va al revés**: tu integración usa el signo contrario. Pon `invert_grid: true` o `invert_battery: true`.

**Un valor sale `--` o un ajuste sale en gris**: no hay entidad para él, o está desactivada en Home Assistant. Mira **Entidades (avanzado)** en el editor y las entidades desactivadas de tu inversor.

**«No encuentro esta tarjeta en el panel para guardarla»**: no se han podido guardar los valores de Uso puerto Gen. Puede que tu panel esté en modo YAML: añade `gen_values` a mano (mira [Valores de Uso puerto Gen](#valores-de-uso-puerto-gen)).

**Los gráficos salen vacíos**: usan las estadísticas a largo plazo, así que un inversor recién añadido necesita un tiempo para tener datos.

¿Sigue sin ir? [Abre una incidencia](https://github.com/Xusespro/deye-inverter-card/issues) con el modelo del inversor, la integración y una captura. Tapa antes tu número de serie.

## Licencia y aviso

[MIT](LICENSE). Es un proyecto independiente de la comunidad, sin relación con Deye ni su respaldo. Deye es una marca de su propietario.

Las capturas usan datos de demostración.
