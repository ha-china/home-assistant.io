电流互感器（CT）夹钳传感器通过检测流过电线的电流来测量您的能源使用情况，从而可以计算出能源使用量。在 Home Assistant 中，我们支持现成的 CT 夹钳传感器，您也可以自己动手制作。

- 我们推荐的现成解决方案是 [Shelly EM](https://www.shelly.com/products/shelly-em-50a-clamp-1?tracking=A7FsiPIfUWsFpnfKHa8SRyUYLXjr2hPq)。该设备具有本地 API，更新会推送到 Home Assistant，并且拥有高质量的[集成](/home-assistant/integrations/shelly/)。
- 您可以使用 ESPHome 的 [CT Clamp Current sensor](https://esphome.io/components/sensor/ct_clamp/) 或诸如 [ATM90E32](https://esphome.io/components/sensor/atm90e32/) 之类的电能计量传感器来自行构建。如果想走 DIY 路线，请查看 [digiblur 的这个视频](https://www.youtube.com/watch?v=n2XZzciz0s4)以入门。
- 使用 Raspberry Pi 时，您可以使用 LeChacal 推出的名为 [RPICT hats](https://lechacal.com/docs/RPICT/Raspberrypi_Current_and_Temperature_Sensor_Adaptor/) 的 CT 夹钳 HAT。它们可以堆叠使用，以扩展可监测的线路数量。它们还能为单相和三相装置提供有功功率、视在功率、无功功率以及功率因数。它们通过 MQTT 与 Home Assistant 集成。

_注意！安装 CT 夹钳传感器设备需要打开您的配电箱。这项工作应由熟悉电气线路的人员完成，在某些地区可能需要持证专业人员。您的合格安装人员会知道如何操作。_

_Disclaimer: Some links in this section are affiliate links._

**Using a dedicated energy meter**

A dedicated energy meter gives you the most accurate readings. Many energy meters also use a CT clamp, but because they measure the voltage and power factor in addition to the current, they can report the actual power and energy accurately. Many DIN-rail energy meters report cumulative energy (kWh) directly and can be integrated using [Modbus](/home-assistant/integrations/modbus/) or [ESPHome](https://esphome.io/).

**Why a current-only CT clamp can be inaccurate**

A DIY CT clamp that measures only current has to assume the voltage and power factor to calculate the power. Power factor describes how much of the current actually does useful work. Inverters, battery systems, and other electronics can draw current that does little or no useful work, even when they are producing or using almost no power. A current-only clamp cannot tell the difference. It multiplies the current it measures by an assumed voltage, so it can report power that is not really flowing.

For example, a solar inverter left idle overnight can still draw a small standby current. In reality this is a small amount of energy being consumed, not produced, but a current-only clamp cannot tell the direction of flow. It may report this current as production, even though the panels are generating nothing. Depending on the inverter, this false reading is often tens to hundreds of watts, which can add up to a noticeable amount of energy over time.
