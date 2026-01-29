import logo from './RadhaRani.png';

function Header() {
    return (
        <nav className="header  overflow-hidden">
            <div className="container-fluid">
                <div className="d-flex align-items-center w-100">
                    <div className="LordRadahDiv">
                        <img className='LordRadhaLogo' src={logo} alt="logo" />
                    </div>
                    <div className="mantra-wrapper">
                        <div className="mantra-scroll">
                            <span>|| नाम जप ||</span>
                            <span>|| राधा राधा ||</span>
                            <span>|| नाम जप ||</span>
                            <span>|| राधा राधा ||</span>
                        </div>
                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Header;
