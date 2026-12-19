import { checkCamera } from "../checkers/camera_check";
import { ZERO_CUT_FLIGHT } from "./ZeroCutShowcase";

const res = checkCamera(ZERO_CUT_FLIGHT.checkSpec);
console.log("=== ZERO-CUT INFINITE LOOP CAMERA CHECK ===");
console.log(res.lines.join("\n"));
if (!res.pass) {
  console.error("ZERO-CUT CAMERA CHECK: FAIL");
  process.exit(1);
}
console.log("ZERO-CUT CAMERA CHECK: PASS");
