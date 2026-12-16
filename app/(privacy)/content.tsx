// The Privacy Policy page, in the landing page's look.
import type { Metadata, Viewport } from 'next';
import type { CSSProperties } from 'react';
import { LegacyScripts, type LegacyScript } from '../legacy-scripts';

export const metadata: Metadata = {
  title: "Privacy Policy · Chamillion",
  description: "How Chamillion, by Spotmies LLP, collects, uses and protects personal data.",
  icons: { icon: [{ url: "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2220%2015%20360%20340%22%3E%3Cpath%20fill%3D%22%230b1220%22%20fill-rule%3D%22evenodd%22%20d%3D%22M%20196.378%2019.365%20C%20189.203%2022.653%2C%20188.722%2026.056%2C%20193.023%2043.092%20C%20196.689%2057.613%2C%20199%2069.417%2C%20199%2073.628%20C%20199%2079.043%2C%20197.895%2079.314%2C%20175.201%2079.457%20C%20157.781%2079.567%2C%20152.836%2079.947%2C%20144%2081.854%20C%2095.147%2092.398%2C%2059.142%20119.963%2C%2037.187%20163.628%20C%205.040%20227.565%2C%2029.370%20302.805%2C%2093.041%20336.355%20C%20139.384%20360.775%2C%20201.512%20351.314%2C%20229.996%20315.500%20C%20259.821%20277.999%2C%20248.597%20227.199%2C%20207%20211.426%20C%20195.952%20207.236%2C%20177.122%20207.164%2C%20166%20211.267%20C%20131.776%20223.895%2C%20122.179%20264.940%2C%20150.179%20278.932%20C%20162.718%20285.198%2C%20176.440%20280.150%2C%20177.719%20268.800%20C%20178.448%20262.333%2C%20175.523%20258.954%2C%20170.837%20260.851%20C%20162.515%20264.221%2C%20158%20262.014%2C%20158%20254.575%20C%20158%20242.070%2C%20175.829%20233.961%2C%20188.500%20240.702%20C%20216.361%20255.526%2C%20206.410%20296.768%2C%20172.620%20306.520%20C%20149.407%20313.220%2C%20118.805%20299.600%2C%20108.067%20277.788%20C%2093.534%20248.267%2C%20115.506%20206.520%2C%20153.233%20191.970%20C%20172.102%20184.694%2C%20186.359%20184.112%2C%20217%20189.368%20C%20272.403%20198.871%2C%20298.147%20197.298%2C%20338.961%20181.918%20C%20358.431%20174.581%2C%20372.525%20164.867%2C%20374.821%20157.202%20C%20378.296%20145.604%2C%20374.783%20127.837%2C%20364.980%20107.434%20C%20345.281%2066.433%2C%20296.209%2032.134%2C%20241.143%2020.877%20C%20228.225%2018.236%2C%20200.860%2017.312%2C%20196.378%2019.365%20M%20286.287%2071.943%20C%20263.597%2080.258%2C%20252.871%20105.169%2C%20262.824%20126.437%20C%20272.467%20147.044%2C%20296.991%20155.738%2C%20317.239%20145.728%20C%20325.922%20141.435%2C%20331.431%20135.894%2C%20335.739%20127.121%20C%20339.868%20118.715%2C%20339.838%20102.225%2C%20335.678%2093.752%20C%20331.543%2085.328%2C%20324.075%2077.654%2C%20316.273%2073.814%20C%20307.805%2069.645%2C%20294.775%2068.832%2C%20286.287%2071.943%20M%20314.500%2094.733%20C%20308.373%2096.267%2C%20303.998%20102.298%2C%20304.004%20109.200%20C%20304.019%20126.917%2C%20329.094%20127.782%2C%20332.612%20110.188%20C%20334.392%20101.289%2C%20323.938%2092.370%2C%20314.500%2094.733%22%2F%3E%3C%2Fsvg%3E", type: "image/svg+xml" }] },
};
export const viewport: Viewport = {"width":"device-width","initialScale":1};

const SCRIPTS: LegacyScript[] = [
  {
    "code": "\n  // The header sits flat on the page at the top and gathers into a floating pill once you scroll (as on the landing page).\n  (() => {\n    const top = document.querySelector('.lg-top');\n    if (!top) return;\n    const on = () => top.classList.toggle('scrolled', scrollY > 16);\n    addEventListener('scroll', on, { passive: true }); on();\n  })();\n"
  },
  {
    "src": "/legal.js",
    "module": false
  }
];

export function PrivacyContent() {
  return (
    <>
      {"\n  "}
      <header className={"lg-top"}>
        <div className={"lg-top-in"}>
          {"\n    "}
          <a className={"lg-brand"} href={"/"} aria-label={"Chamillion home"}>
            <img className={"lg-mark"} src={"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2220%2015%20360%20340%22%3E%3Cpath%20fill%3D%22%230b1220%22%20fill-rule%3D%22evenodd%22%20d%3D%22M%20196.378%2019.365%20C%20189.203%2022.653%2C%20188.722%2026.056%2C%20193.023%2043.092%20C%20196.689%2057.613%2C%20199%2069.417%2C%20199%2073.628%20C%20199%2079.043%2C%20197.895%2079.314%2C%20175.201%2079.457%20C%20157.781%2079.567%2C%20152.836%2079.947%2C%20144%2081.854%20C%2095.147%2092.398%2C%2059.142%20119.963%2C%2037.187%20163.628%20C%205.040%20227.565%2C%2029.370%20302.805%2C%2093.041%20336.355%20C%20139.384%20360.775%2C%20201.512%20351.314%2C%20229.996%20315.500%20C%20259.821%20277.999%2C%20248.597%20227.199%2C%20207%20211.426%20C%20195.952%20207.236%2C%20177.122%20207.164%2C%20166%20211.267%20C%20131.776%20223.895%2C%20122.179%20264.940%2C%20150.179%20278.932%20C%20162.718%20285.198%2C%20176.440%20280.150%2C%20177.719%20268.800%20C%20178.448%20262.333%2C%20175.523%20258.954%2C%20170.837%20260.851%20C%20162.515%20264.221%2C%20158%20262.014%2C%20158%20254.575%20C%20158%20242.070%2C%20175.829%20233.961%2C%20188.500%20240.702%20C%20216.361%20255.526%2C%20206.410%20296.768%2C%20172.620%20306.520%20C%20149.407%20313.220%2C%20118.805%20299.600%2C%20108.067%20277.788%20C%2093.534%20248.267%2C%20115.506%20206.520%2C%20153.233%20191.970%20C%20172.102%20184.694%2C%20186.359%20184.112%2C%20217%20189.368%20C%20272.403%20198.871%2C%20298.147%20197.298%2C%20338.961%20181.918%20C%20358.431%20174.581%2C%20372.525%20164.867%2C%20374.821%20157.202%20C%20378.296%20145.604%2C%20374.783%20127.837%2C%20364.980%20107.434%20C%20345.281%2066.433%2C%20296.209%2032.134%2C%20241.143%2020.877%20C%20228.225%2018.236%2C%20200.860%2017.312%2C%20196.378%2019.365%20M%20286.287%2071.943%20C%20263.597%2080.258%2C%20252.871%20105.169%2C%20262.824%20126.437%20C%20272.467%20147.044%2C%20296.991%20155.738%2C%20317.239%20145.728%20C%20325.922%20141.435%2C%20331.431%20135.894%2C%20335.739%20127.121%20C%20339.868%20118.715%2C%20339.838%20102.225%2C%20335.678%2093.752%20C%20331.543%2085.328%2C%20324.075%2077.654%2C%20316.273%2073.814%20C%20307.805%2069.645%2C%20294.775%2068.832%2C%20286.287%2071.943%20M%20314.500%2094.733%20C%20308.373%2096.267%2C%20303.998%20102.298%2C%20304.004%20109.200%20C%20304.019%20126.917%2C%20329.094%20127.782%2C%20332.612%20110.188%20C%20334.392%20101.289%2C%20323.938%2092.370%2C%20314.500%2094.733%22%2F%3E%3C%2Fsvg%3E"} alt={""} />
            <svg className={"brand-word"} viewBox={"18 12 1278 206"} aria-hidden={"true"}>
            <path fill={"var(--chm-ink, #0b1220)"} fillRule={"evenodd"} d={"M 109.500 16.383 C 56.770 25.059, 19.700 67.213, 19.700 118.500 C 19.700 156.705, 39.747 187.776, 75.788 205.434 C 92.291 213.520, 106.007 216.463, 127 216.425 C 155.615 216.373, 169.731 209.700, 184.936 189.039 C 196.091 173.880, 196.018 167.700, 184.556 157.226 C 173.008 146.671, 163.778 147.809, 155.217 160.842 C 145.373 175.827, 116.649 176.920, 89.676 163.337 C 56.621 146.691, 51.282 103.433, 78.885 75.906 C 101.283 53.569, 138.455 50.887, 160.319 70.030 C 169.776 78.309, 171.772 78.150, 182.096 68.286 C 195.901 55.097, 196.731 48.451, 185.827 38.414 C 167.143 21.216, 135.548 12.096, 109.500 16.383 M 211.400 19.400 L 208 22.800 208 112.950 C 208 211.909, 207.715 207.250, 213.967 210.483 C 218.606 212.882, 236.525 212.587, 240.696 210.044 C 247.614 205.826, 247.468 206.768, 247.796 164.153 C 248.037 132.750, 248.366 125.056, 249.592 122.108 C 259.762 97.652, 293.276 96.899, 304.363 120.878 C 306.399 125.282, 306.524 127.341, 307 164.500 C 307.543 206.859, 307.493 206.501, 313.314 210.050 C 317.355 212.514, 334.056 212.839, 339.510 210.560 C 347.144 207.371, 347.098 207.682, 346.756 161 L 346.451 119.500 343.720 111.369 C 340.242 101.016, 333.098 90.066, 325.098 82.827 C 305.424 65.022, 273.768 61.166, 252.750 74.014 L 248 76.917 247.829 54.709 C 247.735 42.494, 247.558 31.825, 247.435 31 C 247.313 30.175, 247.165 27.992, 247.106 26.150 C 247.030 23.760, 246.025 21.825, 243.600 19.400 L 240.200 16 227.500 16 L 214.800 16 211.400 19.400 M 418 67.457 C 401.588 71.192, 390.999 76.897, 381.303 87.230 C 346.785 124.015, 356.734 184.248, 400.764 205.051 C 423.458 215.774, 451.921 213.877, 467.712 200.589 C 470.875 197.927, 472 198.092, 472 201.216 C 472 208.385, 478.202 212, 490.500 212 C 501.708 212, 505.525 210.327, 508.220 204.236 C 510.064 200.066, 510.147 197.867, 509.741 163.664 C 509.452 139.214, 508.918 126.204, 508.093 123.500 C 498.324 91.476, 479.073 73.152, 449.162 67.409 C 440.336 65.714, 425.557 65.737, 418 67.457 M 428.045 103.039 C 398.585 109.169, 388.340 146.466, 410.504 166.897 C 417.972 173.781, 422.767 175.500, 434.500 175.500 C 446.451 175.500, 452.530 173.102, 460.316 165.316 C 468.102 157.530, 470.500 151.451, 470.500 139.500 C 470.500 130.446, 470.225 128.958, 467.597 123.770 C 459.866 108.507, 443.355 99.853, 428.045 103.039"} />
            <path fill={"var(--chm-on, #3d5afe)"} fillRule={"evenodd"} d={"M 763.204 16.074 C 741.423 27.132, 755.036 61.364, 778.501 54.543 C 801.325 47.908, 797.863 15.405, 774.207 14.226 C 768.841 13.959, 766.641 14.328, 763.204 16.074 M 944.202 15.049 C 928.066 21.524, 926.701 44.481, 941.950 52.911 C 959.236 62.466, 979.090 44.511, 971.452 26.232 C 967.318 16.336, 954.304 10.995, 944.202 15.049 M 818.121 16.667 C 811.758 19.883, 812 16.074, 812 113.067 C 812 210.669, 811.692 206.012, 818.420 210.114 C 822.584 212.654, 839.480 212.815, 844.643 210.365 C 851.882 206.930, 851.466 212.476, 851.801 115 C 852.119 22.632, 852.105 22.329, 847.439 17.940 C 843.964 14.671, 823.802 13.796, 818.121 16.667 M 877.315 16.464 C 870.687 19.346, 871 14.573, 871 112.716 C 871 212.060, 870.572 206.156, 878.062 210.173 C 882.813 212.721, 898.993 212.768, 903.915 210.248 C 911.413 206.410, 911.002 212.070, 910.985 113.016 C 910.969 16.598, 911.268 21.445, 905.088 17.280 C 900.986 14.516, 883.008 13.988, 877.315 16.464 M 568.509 67.575 C 548.569 71.533, 533.729 85.930, 526.841 108 C 524.535 115.386, 524.500 116.167, 524.500 159.500 C 524.500 208.550, 524.290 207.011, 531.460 210.414 C 536.579 212.843, 552.487 212.610, 556.696 210.044 C 563.635 205.813, 563.446 207.081, 564 161.046 C 564.490 120.350, 564.546 119.414, 566.751 115.288 C 576.541 96.968, 602.372 99.669, 607.904 119.591 C 608.598 122.091, 608.991 137.501, 608.994 162.349 C 609.001 205.439, 609.081 206.033, 615.474 209.984 C 619.843 212.684, 636.310 212.896, 641.734 210.322 C 648.562 207.082, 648.776 205.703, 649.559 160 C 650.041 131.871, 650.627 118.584, 651.475 116.500 C 658.771 98.585, 683.637 98.585, 691.692 116.500 C 693.299 120.074, 693.544 124.862, 693.995 161.500 C 694.528 204.775, 694.474 204.306, 699.486 209 C 701.937 211.295, 703.031 211.524, 712.828 211.794 C 725.211 212.135, 729.102 210.789, 732.466 205 C 735.391 199.966, 735.620 120.636, 732.740 110 C 725.049 81.601, 703.906 66, 673.108 66 C 656.841 66, 644.762 70.106, 634.743 79.039 L 628.986 84.173 623.783 79.495 C 610.590 67.633, 590.284 63.254, 568.509 67.575 M 1043.500 67.911 C 1031.790 70.355, 1024.865 73.519, 1017.577 79.753 C 982.145 110.064, 977.989 159.930, 1008.347 190.489 C 1017.497 199.700, 1025.574 204.687, 1038.904 209.355 C 1048.971 212.880, 1074.241 214.337, 1085.343 212.032 C 1114.684 205.941, 1140.379 168.674, 1137.634 136.194 C 1135.340 109.059, 1119.706 85.380, 1096.339 73.648 C 1082.444 66.671, 1060.730 64.314, 1043.500 67.911 M 1200.298 67.618 C 1179.929 71.029, 1164.956 82.168, 1155.924 100.628 C 1149.484 113.790, 1148.977 117.741, 1148.307 160.050 C 1147.444 214.588, 1146.869 213, 1167.473 213 C 1190.437 213, 1190.444 212.984, 1191.906 156 C 1192.743 123.389, 1193.208 120.349, 1198.399 113.543 C 1207.362 101.792, 1229.869 101.020, 1239.385 112.136 C 1244.839 118.509, 1245.823 124.479, 1246.447 155 C 1247.202 191.884, 1249.367 205.606, 1255.206 210.520 C 1258.045 212.909, 1258.683 213, 1272.561 213 L 1286.968 213 1290.234 210.082 L 1293.500 207.164 1293.500 163.332 C 1293.500 113.663, 1293.433 113.168, 1284.885 99.943 C 1267.588 73.181, 1236.962 61.477, 1200.298 67.618 M 758.881 70.503 C 752.935 73.735, 753 72.962, 753 140 C 753 207.727, 752.847 206.054, 759.420 210.160 C 764.425 213.287, 783.774 212.489, 787.551 209 C 793.084 203.889, 793 204.939, 792.994 140.782 C 792.988 77.216, 792.881 75.761, 787.894 71.564 C 784.996 69.126, 784.272 69.002, 773.173 69.040 C 765.037 69.068, 760.707 69.511, 758.881 70.503 M 936.235 72.423 L 932.500 75.846 932.228 138.402 C 931.927 207.529, 931.803 206.038, 938.190 210.021 C 943.421 213.283, 962.664 212.591, 966.551 209 C 972.088 203.886, 972 205.003, 972 140 C 972 74.830, 972.058 75.550, 966.486 71.168 C 964.010 69.220, 962.523 69, 951.850 69 L 939.971 69 936.235 72.423 M 1055.024 103.573 C 1026.040 111.519, 1016.712 146.491, 1038.212 166.601 C 1045.845 173.741, 1050.645 175.500, 1062.500 175.500 C 1071.215 175.500, 1073.222 175.161, 1078.120 172.865 C 1107.642 159.022, 1105.925 116.578, 1075.378 105.067 C 1068.126 102.334, 1061.355 101.838, 1055.024 103.573"} />
          </svg>
          </a>
          {"\n    "}
          <nav className={"lg-nav"}>
            <a href={"/terms"}>
              {"Terms"}
            </a>
            <a href={"/privacy"} aria-current={"page"}>
              {"Privacy"}
            </a>
            <a href={"https://app.chamillion.si/login"}>
              {"Sign in"}
            </a>
            <a className={"lg-go"} href={"https://app.chamillion.si/signup"}>
              {"Get started"}
            </a>
          </nav>
          {"\n  "}
        </div>
      </header>
      {"\n  "}
      <main className={"lg-main"}>
        {"\n    "}
        <nav className={"lg-toc"} aria-label={"On this page"}>
          <b>
            {"On this page"}
          </b>
          <ol>
            {"\n      "}
            <li>
              <a href={"#who"}>
                {"Who we are"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#roles"}>
                {"Whose data it is"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#collect"}>
                {"What we collect"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#use"}>
                {"How we use it"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#google"}>
                {"Google user data"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#share"}>
                {"Who we share it with"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#ai"}>
                {"AI features"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#email"}>
                {"Email campaigns"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#cookies"}>
                {"Cookies"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#keep"}>
                {"How long we keep it"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#security"}>
                {"Security"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#rights"}>
                {"Your rights"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#transfers"}>
                {"Where it's processed"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#children"}>
                {"Children"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#changes"}>
                {"Changes"}
              </a>
            </li>
            {"\n      "}
            <li>
              <a href={"#contact"}>
                {"Contact and grievances"}
              </a>
            </li>
            {"\n    "}
          </ol>
        </nav>
        {"\n    "}
        <article className={"lg-doc"}>
          {"\n      "}
          <h1>
            {"Privacy Policy"}
          </h1>
          {"\n      "}
          <p className={"lg-meta"}>
            {"Last updated 16 December 2026"}
          </p>
          {"\n      "}
          <p className={"lg-lead"}>
            {"This policy explains what personal data Chamillion handles, why, who it's shared with and the choices you have. We collect only what we need to run the service, we don't sell personal data, and we don't use advertising trackers."}
          </p>
          {"\n\n      "}
          <h2 id={"who"}>
            {"1. Who we are"}
          </h2>
          {"\n      "}
          <p>
            {"Chamillion is provided by Spotmies LLP, India (\"Spotmies\", \"we\", \"us\"). This policy covers the Chamillion app and website. It is written with India's Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 in mind."}
          </p>
          {"\n\n      "}
          <h2 id={"roles"}>
            {"2. Whose data it is"}
          </h2>
          {"\n      "}
          <ul>
            {"\n        "}
            <li>
              <b>
                {"Your account data"}
              </b>
              {" (your name, email and how you use Chamillion): we decide how it's used, so we are responsible for it."}
            </li>
            {"\n        "}
            <li>
              <b>
                {"Your customers' data"}
              </b>
              {" (the contacts you upload or who message your numbers, and your conversations with them): your business decides how it's used, and we process it on your behalf, only to provide Chamillion to you. Your business is responsible for having their consent and for answering their requests. If you're one of those customers, please contact the business that messaged you; we'll help them respond."}
            </li>
            {"\n      "}
          </ul>
          {"\n\n      "}
          <h2 id={"collect"}>
            {"3. What we collect"}
          </h2>
          {"\n      "}
          <table>
            {"\n        "}
            <thead>
              <tr>
                <th>
                  {"Kind"}
                </th>
                <th>
                  {"Examples"}
                </th>
              </tr>
            </thead>
            {"\n        "}
            <tbody>
              {"\n          "}
              <tr>
                <td>
                  {"Account"}
                </td>
                <td>
                  {"Name, email, business name, password (stored only as a secure hash), the date you agreed to these policies"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Workspace set-up"}
                </td>
                <td>
                  {"WhatsApp phone number IDs, business account IDs, access tokens, templates, team members and their roles, settings"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Contacts and messages"}
                </td>
                <td>
                  {"Names, phone numbers, tags, notes and lead details; spreadsheets you upload; messages sent and received, with their delivery and read status; campaign results"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"AI use"}
                </td>
                <td>
                  {"Your questions to the Assistant, files you attach, AI drafts and playbooks"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Connected Google accounts"}
                </td>
                <td>
                  {"Your Google account email, encrypted Google tokens, and the Google Calendar and Gmail details described in section 5"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Billing"}
                </td>
                <td>
                  {"Credit packs bought, amounts paid and payment references you give us. We don't collect card or bank details in the app."}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Support"}
                </td>
                <td>
                  {"Issues you report, account deletion requests and the reason you give, and emails you send us"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Technical"}
                </td>
                <td>
                  {"IP address, browser and session information, used to keep you signed in, prevent abuse and fix problems"}
                </td>
              </tr>
              {"\n        "}
            </tbody>
            {"\n      "}
          </table>
          {"\n\n      "}
          <h2 id={"use"}>
            {"4. How we use it"}
          </h2>
          {"\n      "}
          <ul>
            {"\n        "}
            <li>
              {"To provide Chamillion: send your campaigns and replies through Meta, show your inbox and reports, and run the AI features you use."}
            </li>
            {"\n        "}
            <li>
              {"To keep accounts secure: sign-in codes, rate limits, and detecting misuse."}
            </li>
            {"\n        "}
            <li>
              {"To send service emails, such as confirmation codes, invites, password resets and important notices."}
            </li>
            {"\n        "}
            <li>
              {"To manage credits and keep billing records."}
            </li>
            {"\n        "}
            <li>
              {"To support you, and to understand and fix problems."}
            </li>
            {"\n        "}
            <li>
              {"To meet legal obligations."}
            </li>
            {"\n      "}
          </ul>
          {"\n      "}
          <p>
            {"We don't sell personal data, and we don't use your customers' data for our own marketing."}
          </p>
          {"\n\n      "}
          <h2 id={"google"}>
            {"5. Google user data and Google API Services"}
          </h2>
          {"\n      "}
          <p>
            {"If you connect a Google account to Chamillion (to sync meetings with Google Calendar, or to send email campaigns from your Gmail address), we receive limited data from Google through Google APIs. This section explains how we handle that data. Where it differs from the rest of this policy, this section applies."}
          </p>
          {"\n      "}
          <table>
            {"\n        "}
            <thead>
              <tr>
                <th>
                  {"What we access"}
                </th>
                <th>
                  {"Why"}
                </th>
              </tr>
            </thead>
            {"\n        "}
            <tbody>
              {"\n          "}
              <tr>
                <td>
                  {"Your Google account email address (the openid and email scopes)"}
                </td>
                <td>
                  {"To identify your account and show which Google account is connected to your workspace"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Google Calendar events (the calendar.events scope)"}
                </td>
                <td>
                  {"To create, update and delete events on your primary calendar when you book, reschedule or cancel a meeting in Chamillion. We only manage the events Chamillion creates. We don't read, copy or store your other calendar events."}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Gmail (the https://mail.google.com/ scope)"}
                </td>
                <td>
                  {"To send the email campaigns and follow-ups you create in Chamillion from your connected Gmail address, and to check your inbox for replies and bounce notices about those emails, so that follow-ups stop for people who replied and bounced addresses aren't emailed again. For this check we read message headers (sender, subject, date and which email a message replies to), and open the full message only when it looks like a bounce notice. We keep only whether a recipient replied and, for a bounce, the bounced address and the reason. We don't store the content of your emails, and we never mark messages as read, move or delete them."}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Google access and refresh tokens"}
                </td>
                <td>
                  {"To keep your Google Calendar and Gmail connections working. They are stored encrypted, and deleted when you disconnect Google or revoke access."}
                </td>
              </tr>
              {"\n        "}
            </tbody>
            {"\n      "}
          </table>
          {"\n      "}
          <p>
            <b>
              {"How we use it."}
            </b>
            {" We use Google user data only to provide or improve the user-facing features of Chamillion that you choose to use, such as keeping your Chamillion meetings in sync with your Google Calendar and sending the email campaigns you create from your Gmail address."}
          </p>
          {"\n      "}
          <p>
            <b>
              {"What we never do with it."}
            </b>
            {" Chamillion does not:"}
          </p>
          {"\n      "}
          <ul>
            {"\n        "}
            <li>
              {"use Google user data for advertising, including retargeting or personalised or interest-based ads, or for marketing;"}
            </li>
            {"\n        "}
            <li>
              {"sell Google user data;"}
            </li>
            {"\n        "}
            <li>
              {"use Google user data for user profiling, or to determine creditworthiness or for lending purposes;"}
            </li>
            {"\n        "}
            <li>
              {"use Google user data to develop, improve or train generalised AI or machine-learning models;"}
            </li>
            {"\n        "}
            <li>
              {"transfer Google user data to third parties, including third-party AI providers, except as necessary to provide or improve the user-facing feature you use, for security purposes, to comply with applicable law, or as part of a merger, acquisition or sale of assets in which the recipient is bound by these same Limited Use commitments;"}
            </li>
            {"\n        "}
            <li>
              {"allow people to read Google user data, unless you give us permission for specific data, it is needed for security purposes (such as investigating abuse), it is needed to comply with applicable law, or the data is aggregated and anonymised for internal operations."}
            </li>
            {"\n      "}
          </ul>
          {"\n      "}
          <p>
            {"Chamillion's use and transfer to any other app of information received from Google APIs will adhere to the "}
            <a href={"https://developers.google.com/terms/api-services-user-data-policy"}>
              {"Google API Services User Data Policy"}
            </a>
            {", including the Limited Use requirements."}
          </p>
          {"\n      "}
          <p>
            {"You can disconnect Google Calendar or a Gmail account at any time in Chamillion's settings, or remove Chamillion's access from your "}
            <a href={"https://myaccount.google.com/permissions"}>
              {"Google Account permissions"}
            </a>
            {". When you disconnect, we delete the stored Google tokens and connected account details."}
          </p>
          {"\n\n      "}
          <h2 id={"share"}>
            {"6. Who we share it with"}
          </h2>
          {"\n      "}
          <p>
            {"We share data only with the service providers that run Chamillion, and only what each one needs:"}
          </p>
          {"\n      "}
          <table>
            {"\n        "}
            <thead>
              <tr>
                <th>
                  {"Provider"}
                </th>
                <th>
                  {"Why"}
                </th>
              </tr>
            </thead>
            {"\n        "}
            <tbody>
              {"\n          "}
              <tr>
                <td>
                  {"Meta Platforms (WhatsApp Business Platform)"}
                </td>
                <td>
                  {"To send and receive your WhatsApp messages and manage templates and numbers"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Hosting and database providers"}
                </td>
                <td>
                  {"To run the app and store its data"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Resend"}
                </td>
                <td>
                  {"To deliver service emails"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Amazon Web Services (Amazon SES)"}
                </td>
                <td>
                  {"To deliver your email campaigns, and report deliveries, bounces, complaints and unsubscribes"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"AI providers (Anthropic, Google)"}
                </td>
                <td>
                  {"To answer Assistant questions and draft replies, only when you use AI features"}
                </td>
              </tr>
              {"\n          "}
              <tr>
                <td>
                  {"Our link service"}
                </td>
                <td>
                  {"To shorten and count clicks on links in your template buttons"}
                </td>
              </tr>
              {"\n        "}
            </tbody>
            {"\n      "}
          </table>
          {"\n      "}
          <p>
            {"We may also disclose data when the law requires it, to protect people's safety or rights, or as part of a merger or sale of the business, in which case this policy continues to apply."}
          </p>
          {"\n      "}
          <p>
            {"Google user data received through Google APIs is excluded from general sharing outside section 5. We share or transfer Google user data only as section 5 and the "}
            <a href={"https://developers.google.com/terms/api-services-user-data-policy"}>
              {"Google API Services User Data Policy"}
            </a>
            {" (including Limited Use) allow, and never with AI providers for training."}
          </p>
          {"\n\n      "}
          <h2 id={"ai"}>
            {"7. AI features"}
          </h2>
          {"\n      "}
          <p>
            {"When you use the Assistant or the Inbox lead assistant, the text, conversation history and files needed for that request are sent to the AI provider you use. We send only what the request needs. If you connect your own AI provider key, that provider's own terms and privacy policy also apply."}
          </p>
          {"\n      "}
          <p>
            {"Google user data received through Google APIs (see section 5) is not sent to third-party AI providers (such as Anthropic, Google or other external AI models) unless you explicitly start a feature that requires it and the transfer complies with Google's Limited Use requirements. Google user data is never used to train, fine-tune or improve generalised AI or machine-learning models."}
          </p>
          {"\n\n      "}
          <h2 id={"email"}>
            {"8. Email campaigns"}
          </h2>
          {"\n      "}
          <p>
            {"For email campaigns we process recipients' email addresses and delivery events (delivered, bounced, complained, unsubscribed). Email is sent through Amazon Web Services (Amazon SES), acting as our processor, or through your own Gmail account if you connect one (see section 5). We retain unsubscribe and suppression records so we do not email someone who has opted out."}
          </p>
          {"\n\n      "}
          <h2 id={"cookies"}>
            {"9. Cookies and local storage"}
          </h2>
          {"\n      "}
          <p>
            {"We use one essential cookie to keep you signed in. Your browser's local storage remembers display preferences such as theme and layout. We don't use advertising or third-party tracking cookies."}
          </p>
          {"\n\n      "}
          <h2 id={"keep"}>
            {"10. How long we keep it"}
          </h2>
          {"\n      "}
          <ul>
            {"\n        "}
            <li>
              {"We keep your data while your account and workspaces exist."}
            </li>
            {"\n        "}
            <li>
              {"When a workspace is deleted, its data (numbers, contacts, campaigns, messages and files) is deleted. When your account is deleted, your account data is deleted, along with workspaces only you used."}
            </li>
            {"\n        "}
            <li>
              {"Copies in backups are overwritten in the normal course of time. We keep billing records for as long as the law requires."}
            </li>
            {"\n      "}
          </ul>
          {"\n\n      "}
          <h2 id={"security"}>
            {"11. Security"}
          </h2>
          {"\n      "}
          <p>
            {"We use HTTPS, store passwords only as salted hashes, encrypt stored WhatsApp access tokens and AI keys, limit access by role inside each workspace, and rate-limit sign-in and sending. No system is perfectly secure; if we learn of a breach that affects you, we'll tell you and the authorities as the law requires."}
          </p>
          {"\n\n      "}
          <h2 id={"rights"}>
            {"12. Your rights"}
          </h2>
          {"\n      "}
          <p>
            {"You can ask to access, correct or delete your personal data, ask us to stop using it, nominate someone to act for you, and raise a grievance with us. You can correct most details yourself in Settings and request account deletion from Settings → Account. For anything else, email "}
            <a href={"mailto:connect@sendon.si"}>
              {"connect@sendon.si"}
            </a>
            {" or "}
            <a href={"mailto:official.chamillion@gmail.com"}>
              {"official.chamillion@gmail.com"}
            </a>
            {". We'll reply within 30 days. If you're not satisfied, you may complain to the Data Protection Board of India."}
          </p>
          {"\n\n      "}
          <h2 id={"transfers"}>
            {"13. Where it's processed"}
          </h2>
          {"\n      "}
          <p>
            {"Some of our providers store or process data outside India. We use providers that protect data to a standard consistent with this policy and with Indian law."}
          </p>
          {"\n\n      "}
          <h2 id={"children"}>
            {"14. Children"}
          </h2>
          {"\n      "}
          <p>
            {"Chamillion is for businesses and isn't meant for anyone under 18. We don't knowingly collect children's data from account holders."}
          </p>
          {"\n\n      "}
          <h2 id={"changes"}>
            {"15. Changes to this policy"}
          </h2>
          {"\n      "}
          <p>
            {"We may update this policy. If a change is significant, we'll tell you by email or in the app before it takes effect."}
          </p>
          {"\n\n      "}
          <h2 id={"contact"}>
            {"16. Contact and grievances"}
          </h2>
          {"\n      "}
          <p>
            {"Grievance Officer, Spotmies LLP · "}
            <a href={"mailto:connect@sendon.si"}>
              {"connect@sendon.si"}
            </a>
            {" · "}
            <a href={"mailto:official.chamillion@gmail.com"}>
              {"official.chamillion@gmail.com"}
            </a>
            {" · "}
            <a href={"tel:+917207333883"}>
              {"+91 72073 33883"}
            </a>
          </p>
          {"\n    "}
        </article>
        {"\n  "}
      </main>
      {"\n  "}
      <footer className={"lg-foot"}>
        <a className={"lg-foot-brand"} href={"/"} aria-label={"Chamillion home"}>
            <img className={"lg-mark"} src={"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2220%2015%20360%20340%22%3E%3Cpath%20fill%3D%22%230b1220%22%20fill-rule%3D%22evenodd%22%20d%3D%22M%20196.378%2019.365%20C%20189.203%2022.653%2C%20188.722%2026.056%2C%20193.023%2043.092%20C%20196.689%2057.613%2C%20199%2069.417%2C%20199%2073.628%20C%20199%2079.043%2C%20197.895%2079.314%2C%20175.201%2079.457%20C%20157.781%2079.567%2C%20152.836%2079.947%2C%20144%2081.854%20C%2095.147%2092.398%2C%2059.142%20119.963%2C%2037.187%20163.628%20C%205.040%20227.565%2C%2029.370%20302.805%2C%2093.041%20336.355%20C%20139.384%20360.775%2C%20201.512%20351.314%2C%20229.996%20315.500%20C%20259.821%20277.999%2C%20248.597%20227.199%2C%20207%20211.426%20C%20195.952%20207.236%2C%20177.122%20207.164%2C%20166%20211.267%20C%20131.776%20223.895%2C%20122.179%20264.940%2C%20150.179%20278.932%20C%20162.718%20285.198%2C%20176.440%20280.150%2C%20177.719%20268.800%20C%20178.448%20262.333%2C%20175.523%20258.954%2C%20170.837%20260.851%20C%20162.515%20264.221%2C%20158%20262.014%2C%20158%20254.575%20C%20158%20242.070%2C%20175.829%20233.961%2C%20188.500%20240.702%20C%20216.361%20255.526%2C%20206.410%20296.768%2C%20172.620%20306.520%20C%20149.407%20313.220%2C%20118.805%20299.600%2C%20108.067%20277.788%20C%2093.534%20248.267%2C%20115.506%20206.520%2C%20153.233%20191.970%20C%20172.102%20184.694%2C%20186.359%20184.112%2C%20217%20189.368%20C%20272.403%20198.871%2C%20298.147%20197.298%2C%20338.961%20181.918%20C%20358.431%20174.581%2C%20372.525%20164.867%2C%20374.821%20157.202%20C%20378.296%20145.604%2C%20374.783%20127.837%2C%20364.980%20107.434%20C%20345.281%2066.433%2C%20296.209%2032.134%2C%20241.143%2020.877%20C%20228.225%2018.236%2C%20200.860%2017.312%2C%20196.378%2019.365%20M%20286.287%2071.943%20C%20263.597%2080.258%2C%20252.871%20105.169%2C%20262.824%20126.437%20C%20272.467%20147.044%2C%20296.991%20155.738%2C%20317.239%20145.728%20C%20325.922%20141.435%2C%20331.431%20135.894%2C%20335.739%20127.121%20C%20339.868%20118.715%2C%20339.838%20102.225%2C%20335.678%2093.752%20C%20331.543%2085.328%2C%20324.075%2077.654%2C%20316.273%2073.814%20C%20307.805%2069.645%2C%20294.775%2068.832%2C%20286.287%2071.943%20M%20314.500%2094.733%20C%20308.373%2096.267%2C%20303.998%20102.298%2C%20304.004%20109.200%20C%20304.019%20126.917%2C%20329.094%20127.782%2C%20332.612%20110.188%20C%20334.392%20101.289%2C%20323.938%2092.370%2C%20314.500%2094.733%22%2F%3E%3C%2Fsvg%3E"} alt={""} />
            <svg className={"brand-word"} viewBox={"18 12 1278 206"} aria-hidden={"true"}>
            <path fill={"var(--chm-ink, #0b1220)"} fillRule={"evenodd"} d={"M 109.500 16.383 C 56.770 25.059, 19.700 67.213, 19.700 118.500 C 19.700 156.705, 39.747 187.776, 75.788 205.434 C 92.291 213.520, 106.007 216.463, 127 216.425 C 155.615 216.373, 169.731 209.700, 184.936 189.039 C 196.091 173.880, 196.018 167.700, 184.556 157.226 C 173.008 146.671, 163.778 147.809, 155.217 160.842 C 145.373 175.827, 116.649 176.920, 89.676 163.337 C 56.621 146.691, 51.282 103.433, 78.885 75.906 C 101.283 53.569, 138.455 50.887, 160.319 70.030 C 169.776 78.309, 171.772 78.150, 182.096 68.286 C 195.901 55.097, 196.731 48.451, 185.827 38.414 C 167.143 21.216, 135.548 12.096, 109.500 16.383 M 211.400 19.400 L 208 22.800 208 112.950 C 208 211.909, 207.715 207.250, 213.967 210.483 C 218.606 212.882, 236.525 212.587, 240.696 210.044 C 247.614 205.826, 247.468 206.768, 247.796 164.153 C 248.037 132.750, 248.366 125.056, 249.592 122.108 C 259.762 97.652, 293.276 96.899, 304.363 120.878 C 306.399 125.282, 306.524 127.341, 307 164.500 C 307.543 206.859, 307.493 206.501, 313.314 210.050 C 317.355 212.514, 334.056 212.839, 339.510 210.560 C 347.144 207.371, 347.098 207.682, 346.756 161 L 346.451 119.500 343.720 111.369 C 340.242 101.016, 333.098 90.066, 325.098 82.827 C 305.424 65.022, 273.768 61.166, 252.750 74.014 L 248 76.917 247.829 54.709 C 247.735 42.494, 247.558 31.825, 247.435 31 C 247.313 30.175, 247.165 27.992, 247.106 26.150 C 247.030 23.760, 246.025 21.825, 243.600 19.400 L 240.200 16 227.500 16 L 214.800 16 211.400 19.400 M 418 67.457 C 401.588 71.192, 390.999 76.897, 381.303 87.230 C 346.785 124.015, 356.734 184.248, 400.764 205.051 C 423.458 215.774, 451.921 213.877, 467.712 200.589 C 470.875 197.927, 472 198.092, 472 201.216 C 472 208.385, 478.202 212, 490.500 212 C 501.708 212, 505.525 210.327, 508.220 204.236 C 510.064 200.066, 510.147 197.867, 509.741 163.664 C 509.452 139.214, 508.918 126.204, 508.093 123.500 C 498.324 91.476, 479.073 73.152, 449.162 67.409 C 440.336 65.714, 425.557 65.737, 418 67.457 M 428.045 103.039 C 398.585 109.169, 388.340 146.466, 410.504 166.897 C 417.972 173.781, 422.767 175.500, 434.500 175.500 C 446.451 175.500, 452.530 173.102, 460.316 165.316 C 468.102 157.530, 470.500 151.451, 470.500 139.500 C 470.500 130.446, 470.225 128.958, 467.597 123.770 C 459.866 108.507, 443.355 99.853, 428.045 103.039"} />
            <path fill={"var(--chm-on, #3d5afe)"} fillRule={"evenodd"} d={"M 763.204 16.074 C 741.423 27.132, 755.036 61.364, 778.501 54.543 C 801.325 47.908, 797.863 15.405, 774.207 14.226 C 768.841 13.959, 766.641 14.328, 763.204 16.074 M 944.202 15.049 C 928.066 21.524, 926.701 44.481, 941.950 52.911 C 959.236 62.466, 979.090 44.511, 971.452 26.232 C 967.318 16.336, 954.304 10.995, 944.202 15.049 M 818.121 16.667 C 811.758 19.883, 812 16.074, 812 113.067 C 812 210.669, 811.692 206.012, 818.420 210.114 C 822.584 212.654, 839.480 212.815, 844.643 210.365 C 851.882 206.930, 851.466 212.476, 851.801 115 C 852.119 22.632, 852.105 22.329, 847.439 17.940 C 843.964 14.671, 823.802 13.796, 818.121 16.667 M 877.315 16.464 C 870.687 19.346, 871 14.573, 871 112.716 C 871 212.060, 870.572 206.156, 878.062 210.173 C 882.813 212.721, 898.993 212.768, 903.915 210.248 C 911.413 206.410, 911.002 212.070, 910.985 113.016 C 910.969 16.598, 911.268 21.445, 905.088 17.280 C 900.986 14.516, 883.008 13.988, 877.315 16.464 M 568.509 67.575 C 548.569 71.533, 533.729 85.930, 526.841 108 C 524.535 115.386, 524.500 116.167, 524.500 159.500 C 524.500 208.550, 524.290 207.011, 531.460 210.414 C 536.579 212.843, 552.487 212.610, 556.696 210.044 C 563.635 205.813, 563.446 207.081, 564 161.046 C 564.490 120.350, 564.546 119.414, 566.751 115.288 C 576.541 96.968, 602.372 99.669, 607.904 119.591 C 608.598 122.091, 608.991 137.501, 608.994 162.349 C 609.001 205.439, 609.081 206.033, 615.474 209.984 C 619.843 212.684, 636.310 212.896, 641.734 210.322 C 648.562 207.082, 648.776 205.703, 649.559 160 C 650.041 131.871, 650.627 118.584, 651.475 116.500 C 658.771 98.585, 683.637 98.585, 691.692 116.500 C 693.299 120.074, 693.544 124.862, 693.995 161.500 C 694.528 204.775, 694.474 204.306, 699.486 209 C 701.937 211.295, 703.031 211.524, 712.828 211.794 C 725.211 212.135, 729.102 210.789, 732.466 205 C 735.391 199.966, 735.620 120.636, 732.740 110 C 725.049 81.601, 703.906 66, 673.108 66 C 656.841 66, 644.762 70.106, 634.743 79.039 L 628.986 84.173 623.783 79.495 C 610.590 67.633, 590.284 63.254, 568.509 67.575 M 1043.500 67.911 C 1031.790 70.355, 1024.865 73.519, 1017.577 79.753 C 982.145 110.064, 977.989 159.930, 1008.347 190.489 C 1017.497 199.700, 1025.574 204.687, 1038.904 209.355 C 1048.971 212.880, 1074.241 214.337, 1085.343 212.032 C 1114.684 205.941, 1140.379 168.674, 1137.634 136.194 C 1135.340 109.059, 1119.706 85.380, 1096.339 73.648 C 1082.444 66.671, 1060.730 64.314, 1043.500 67.911 M 1200.298 67.618 C 1179.929 71.029, 1164.956 82.168, 1155.924 100.628 C 1149.484 113.790, 1148.977 117.741, 1148.307 160.050 C 1147.444 214.588, 1146.869 213, 1167.473 213 C 1190.437 213, 1190.444 212.984, 1191.906 156 C 1192.743 123.389, 1193.208 120.349, 1198.399 113.543 C 1207.362 101.792, 1229.869 101.020, 1239.385 112.136 C 1244.839 118.509, 1245.823 124.479, 1246.447 155 C 1247.202 191.884, 1249.367 205.606, 1255.206 210.520 C 1258.045 212.909, 1258.683 213, 1272.561 213 L 1286.968 213 1290.234 210.082 L 1293.500 207.164 1293.500 163.332 C 1293.500 113.663, 1293.433 113.168, 1284.885 99.943 C 1267.588 73.181, 1236.962 61.477, 1200.298 67.618 M 758.881 70.503 C 752.935 73.735, 753 72.962, 753 140 C 753 207.727, 752.847 206.054, 759.420 210.160 C 764.425 213.287, 783.774 212.489, 787.551 209 C 793.084 203.889, 793 204.939, 792.994 140.782 C 792.988 77.216, 792.881 75.761, 787.894 71.564 C 784.996 69.126, 784.272 69.002, 773.173 69.040 C 765.037 69.068, 760.707 69.511, 758.881 70.503 M 936.235 72.423 L 932.500 75.846 932.228 138.402 C 931.927 207.529, 931.803 206.038, 938.190 210.021 C 943.421 213.283, 962.664 212.591, 966.551 209 C 972.088 203.886, 972 205.003, 972 140 C 972 74.830, 972.058 75.550, 966.486 71.168 C 964.010 69.220, 962.523 69, 951.850 69 L 939.971 69 936.235 72.423 M 1055.024 103.573 C 1026.040 111.519, 1016.712 146.491, 1038.212 166.601 C 1045.845 173.741, 1050.645 175.500, 1062.500 175.500 C 1071.215 175.500, 1073.222 175.161, 1078.120 172.865 C 1107.642 159.022, 1105.925 116.578, 1075.378 105.067 C 1068.126 102.334, 1061.355 101.838, 1055.024 103.573"} />
          </svg>
          </a>
        <span>
          {"© 2026 · Made by Spotmies"}
        </span>
        <a href={"/terms"}>
          {"Terms of Service"}
        </a>
        <a href={"/privacy"}>
          {"Privacy Policy"}
        </a>
        <a href={"/"}>
          {"Home"}
        </a>
      </footer>
      {"\n\n\n"}
      <LegacyScripts scripts={SCRIPTS} mutedVideos={[]} />
    </>
  );
}
