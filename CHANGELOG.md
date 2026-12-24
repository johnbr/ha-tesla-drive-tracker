# Changelog

## [0.4.2](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.4.1...v0.4.2) (2026-12-24)


### Bug Fixes

* keep the pin when the car renames a destination without resending its position ([#53](https://github.com/johnbr/ha-tesla-drive-tracker/issues/53)) ([23a20e3](https://github.com/johnbr/ha-tesla-drive-tracker/commit/23a20e38d90ddb5473ec00cd98856bcdc28a9320))

## [0.4.1](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.4.0...v0.4.1) (2026-12-10)


### Bug Fixes

* zoom in as far as the dashboard's maps when fitting the trip ([#43](https://github.com/johnbr/ha-tesla-drive-tracker/issues/43)) ([6b8f10c](https://github.com/johnbr/ha-tesla-drive-tracker/commit/6b8f10c65306422db14ac043fa98663dd50d9fcc))

## [0.4.0](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.3.1...v0.4.0) (2026-12-02)


### Features

* size the map by its shape with aspect_ratio ([#36](https://github.com/johnbr/ha-tesla-drive-tracker/issues/36)) ([60e066c](https://github.com/johnbr/ha-tesla-drive-tracker/commit/60e066cf3e3c9aa4d980a6dfbde63616a186b026))


### Bug Fixes

* keep zooming in on the destination as the car closes on it ([#35](https://github.com/johnbr/ha-tesla-drive-tracker/issues/35)) ([bdcb6f2](https://github.com/johnbr/ha-tesla-drive-tracker/commit/bdcb6f24a7ddad4e83ef63859324766649318a02))

## [0.3.1](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.3.0...v0.3.1) (2026-11-21)


### Bug Fixes

* stop the car sliding, mostly backing up as it stops ([#31](https://github.com/johnbr/ha-tesla-drive-tracker/issues/31)) ([5480edc](https://github.com/johnbr/ha-tesla-drive-tracker/commit/5480edc1bf1126d65bf417f2247fcf27937a4358))

## [0.3.0](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.2.3...v0.3.0) (2026-11-17)


### Features

* record drives to replay them against a change ([#28](https://github.com/johnbr/ha-tesla-drive-tracker/issues/28)) ([0ebf59b](https://github.com/johnbr/ha-tesla-drive-tracker/commit/0ebf59b3bee0ce30fcc91fe1aa5437b5c7e606b6))

## [0.2.3](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.2.2...v0.2.3) (2026-11-17)


### Bug Fixes

* keep the car in its lane instead of flicking it across the route ([#26](https://github.com/johnbr/ha-tesla-drive-tracker/issues/26)) ([2c3e90e](https://github.com/johnbr/ha-tesla-drive-tracker/commit/2c3e90e6f306ba95308cf1e6f532e63b7e94f041))

## [0.2.2](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.2.1...v0.2.2) (2026-11-15)


### Bug Fixes

* draw the car above the route and trail on Google Maps ([#24](https://github.com/johnbr/ha-tesla-drive-tracker/issues/24)) ([9423101](https://github.com/johnbr/ha-tesla-drive-tracker/commit/9423101f5e25814ef2f652b753aef10610a26c75))

## [0.2.1](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.2.0...v0.2.1) (2026-11-15)


### Bug Fixes

* give the car a dark edge and a shadow so it stands out on the map ([#22](https://github.com/johnbr/ha-tesla-drive-tracker/issues/22)) ([c48a183](https://github.com/johnbr/ha-tesla-drive-tracker/commit/c48a1831b92911ae637987d94797cced8dbe088a))

## [0.2.0](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.1.3...v0.2.0) (2026-11-15)


### Features

* offer Google Maps as the map, with satellite and traffic ([#20](https://github.com/johnbr/ha-tesla-drive-tracker/issues/20)) ([1b912e4](https://github.com/johnbr/ha-tesla-drive-tracker/commit/1b912e4a097763f9074d2401be0361f508bbfc0a))


### Bug Fixes

* draw the car about 20% smaller by default ([#19](https://github.com/johnbr/ha-tesla-drive-tracker/issues/19)) ([67c2595](https://github.com/johnbr/ha-tesla-drive-tracker/commit/67c259563699755826f1e87aa6d955d2f3f3654b))

## [0.1.3](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.1.2...v0.1.3) (2026-11-12)


### Bug Fixes

* steer and pace the car with speed and heading between position fixes ([#15](https://github.com/johnbr/ha-tesla-drive-tracker/issues/15)) ([de8187b](https://github.com/johnbr/ha-tesla-drive-tracker/commit/de8187be79dbe130277ff9b9e87db61624e96dda))

## [0.1.2](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.1.1...v0.1.2) (2026-11-12)


### Bug Fixes

* put the info panel below the map by default so it never covers the car ([#12](https://github.com/johnbr/ha-tesla-drive-tracker/issues/12)) ([e22d646](https://github.com/johnbr/ha-tesla-drive-tracker/commit/e22d646737e0e9fe5d5d4e1321e03bdd246e6daa))

## [0.1.1](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.1.0...v0.1.1) (2026-11-07)


### Bug Fixes

* tie route events to driving and arrivals to each destination ([#10](https://github.com/johnbr/ha-tesla-drive-tracker/issues/10)) ([b041aa3](https://github.com/johnbr/ha-tesla-drive-tracker/commit/b041aa3a4ee0235e8c471e3ba14aeed7d24f933c))

## [0.1.0](https://github.com/johnbr/ha-tesla-drive-tracker/compare/v0.0.1...v0.1.0) (2026-11-07)


### Features

* add the trip engine and destination pairing ([2b98b8d](https://github.com/johnbr/ha-tesla-drive-tracker/commit/2b98b8d222c25edc07247c71b8052ec61f7ce633))
* decode RouteLine and keep trips from hanging ([1957c07](https://github.com/johnbr/ha-tesla-drive-tracker/commit/1957c07d48e87a616008c8a3fe25abfc932c239b))
* find a car's sources through the registry ([5ddbbdc](https://github.com/johnbr/ha-tesla-drive-tracker/commit/5ddbbdc3d0930ac55c9031b1ae84aa3814d7d2c1))
* follow a car's drives and publish them ([#3](https://github.com/johnbr/ha-tesla-drive-tracker/issues/3)) ([3c8d77d](https://github.com/johnbr/ha-tesla-drive-tracker/commit/3c8d77dd63dfc2aa19c1468cd631da258587d9ce))
* redact a hidden destination at the source ([63e0ae0](https://github.com/johnbr/ha-tesla-drive-tracker/commit/63e0ae07e1f1838430f9dd7e2d682672ec2f858c))
* show the drive live on a map ([#4](https://github.com/johnbr/ha-tesla-drive-tracker/issues/4)) ([d3eff41](https://github.com/johnbr/ha-tesla-drive-tracker/commit/d3eff414135624c884b1227e60bcaf1b715d7cec))


### Bug Fixes

* frame the car and destination while driving ([#9](https://github.com/johnbr/ha-tesla-drive-tracker/issues/9)) ([15db4b5](https://github.com/johnbr/ha-tesla-drive-tracker/commit/15db4b5da00cd0ff342e364e5d95e269a81e213e))
* keep the route through a poll and measure trips without an odometer ([#8](https://github.com/johnbr/ha-tesla-drive-tracker/issues/8)) ([3d601c8](https://github.com/johnbr/ha-tesla-drive-tracker/commit/3d601c8399f889c05864246f3269984f61bf105a))
* show the destination by default ([#7](https://github.com/johnbr/ha-tesla-drive-tracker/issues/7)) ([256039e](https://github.com/johnbr/ha-tesla-drive-tracker/commit/256039e0a54866ac495dcf2f254e787f3e3c6f58))
