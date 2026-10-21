import react from 'react';

const Main = () => {
    return (
        <main>
            <section className="clients">
                <div className="clients-title">Our Clients</div>

                <div className="clients-subtitle">
                    We have been working with some Fortune 500+ clients
                </div>

                <div className="clients-logos">
                    <img src="./public/module3_sass/Logo (1).svg" alt="Client logo" />
                    <img src="./public/module3_sass/Logo (2).svg" alt="Client logo" />
                    <img src="./public/module3_sass/Logo (3).svg" alt="Client logo" />
                    <img src="./public/module3_sass/Logo (4).svg" alt="Client logo" />
                    <img src="./public/module3_sass/Logo (5).svg" alt="Client logo" />
                    <img src="./public/module3_sass/Logo (6).svg" alt="Client logo" />
                </div>
            </section>

            <section className="community">
                <div className="community-title">
                    Manage your entire community in a single system
                </div>

                <div className="community-subtitle">
                    We have been working with some Fortune 500+ clients
                </div>

                <div className="community-cards">
                    <img
                        src="./public/module3_sass/Membership Organizatios.svg"
                        alt="Membership organizations"
                    />
                    <img
                        src="./public/module3_sass/National Associations.svg"
                        alt="National associations"
                    />
                    <img
                        src="./public/module3_sass/National Associations (1).svg"
                        alt="Community organization"
                    />
                </div>
            </section>

            <section className="unlock">
                <img
                    className="unlock-image"
                    src="./public/module3_sass/Frame 35.jpg"
                    alt="Pixelgrade illustration"
                />

                <div className="unlock-content">
                    <div className="unlock-title">
                        The unseen of spending three years at Pixelgrade
                    </div>

                    <div className="unlock-subtitle">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed sit amet justo ipsum. Sed accumsan quam vitae est
                        varius fringilla. Pellentesque placerat vestibulum lorem
                        sed porta. Nullam mattis tristique iaculis. Nullam
                        pulvinar sit amet risus pretium auctor. Etiam quis massa
                        pulvinar, aliquam quam vitae, tempus sem. Donec elementum
                        pulvinar odio.
                    </div>

                    <button className="unlock-btn">Learn More</button>
                </div>
            </section>

            <section className="achievements">
                <div className="achievements-heading">
                    <div className="achievements-title">
                        Helping a local
                        <span>business reinvent itself</span>
                    </div>

                    <div className="achievements-subtitle">
                        We reached here with our hard work and dedication
                    </div>
                </div>

                <img
                    className="achievements-image"
                    src="./public/module3_sass/Counts.svg"
                    alt="Company achievements"
                />
            </section>

            <section className="calendar">
                <img
                    className="calendar-image"
                    src="./public/module3_sass/pana.jpg"
                    alt="Calendar illustration"
                />

                <div className="calendar-content">
                    <div className="calendar-title">
                        How to design your site footer like we did
                    </div>

                    <div className="calendar-subtitle">
                        Donec a eros justo. Fusce egestas tristique ultrices.
                        Nam tempor, augue nec tincidunt molestie, massa nunc
                        varius arcu, at scelerisque elit erat a magna. Donec
                        quis erat at libero ultrices mollis. In hac habitasse
                        platea dictumst. Vivamus vehicula leo dui, at porta
                        nisi facilisis finibus. In euismod augue vitae nisi
                        ultricies, non aliquet urna tincidunt. Integer in nisi
                        eget nulla commodo faucibus efficitur quis massa.
                        Praesent felis est, finibus et nisi ac, hendrerit
                        venenatis libero. Donec consectetur faucibus ipsum
                        id gravida.
                    </div>

                    <button className="calendar-btn">Learn More</button>
                </div>
            </section>

            <section className="customer">
                <img
                    className="customer-image"
                    src="./public/module3_sass/image 9.svg"
                    alt="Customer"
                />

                <div className="customer-content">
                    <div className="customer-text">
                        Maecenas dignissim justo eget nulla rutrum molestie.
                        Maecenas lobortis sem dui, vel rutrum risus tincidunt
                        ullamcorper. Proin eu enim metus. Vivamus sed libero
                        ornare, tristique quam in, gravida enim. Nullam ut
                        molestie arcu, at hendrerit elit. Morbi laoreet elit
                        at ligula molestie, nec molestie mi blandit.
                        Suspendisse cursus tellus sed augue ultrices, quis
                        tristique nulla sodales. Suspendisse eget lorem eu
                        turpis vestibulum pretium. Suspendisse potenti.
                        Quisque malesuada enim sapien, vitae placerat ante
                        feugiat eget. Quisque vulputate odio neque, eget
                        efficitur libero condimentum id. Curabitur id nibh
                        id sem dignissim finibus ac sit amet magna.
                    </div>

                    <div className="customer-author">Tim Smith</div>

                    <div className="customer-source">
                        British Dragon Boat Racing Association
                    </div>

                    <img
                        className="customer-logos"
                        src="./public/module3_sass/Frame 14.svg"
                        alt="Customer and partner logos"
                    />
                </div>
            </section>

            <section className="updates">
                <div className="updates-title">
                    Caring is the new marketing
                </div>

                <div className="updates-subtitle">
                    The Nexcent blog is the best place to read about the latest
                    membership insights, trends and more. See who's joining the
                    community, read about how our community are increasing
                    their membership income and lot's more.
                </div>

                <img
                    className="updates-image"
                    src="./public/module3_sass/Frame 15.svg"
                    alt="Latest updates"
                />
            </section>

            <section className="demo">
                <div className="demo-title">
                    Pellentesque suscipit fringilla libero eu.
                </div>

                <button className="demo-btn">Get a Demo →</button>
            </section>
        </main>

                )
}

export default Main;
