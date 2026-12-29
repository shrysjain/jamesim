// Upper 16 bits are membership; lower 16 bits are the accepted counterpart groups.
export const CollisionGroups = {
  field: 0x0001ffff,
  // The chassis follows bump height through its level suspension platform.
  // Fuel, probes and ray queries still use the original bump triangles.
  fieldExceptChassis: 0x0001fffb,
  wallChassis: 0x00010004,
  fuel: 0x0002ffff,
  groundFuel: 0x0002fffb,
  chassis: 0x0004ffff,
  // Carried fuel transmits static-field contacts through a retaining cover.
  // Zero-density attached proxies share chassis membership, excluding bumps.
  coveredCargo: 0x00040001,
  wheelFuel: 0x00040002,
  probe: 0x0008ffff,
};
