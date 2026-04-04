import writeup from "./writeup-styles.module.css";
import pfp from "@/assets/images/Snapchat-537208565.jpg";
import dispImg from "@/assets/images/6786013.jpg";
export const ArticleWriteup = () => {
  return (
    <>
      <div className={writeup.container}>
        <div className={writeup.title}>
          <span>
            How a 2-Person Firm Used a $20 AI Subscription to Outmaneuver a
            100-Lawyer Corporate Giant.
          </span>
        </div>
        <div className={writeup.subheader}>
          <span>
            Forget expensive, specialized “industry AI.” The future of knowledge
            work belongs to those who know how to code their own judgment.
          </span>
        </div>

        <div className={writeup.details}>
          <div className={writeup.author}>
            <img src={pfp} alt="author_img" />
          </div>
          <span className={writeup["author-name"]}>Obi</span>&bull;
          <span className={writeup.pubDate}>Sept 14, 2026</span>
        </div>

        <div className={writeup.image}>
          <img
            className={writeup.dispImg}
            // src={dispImg}
            src="https://plus.unsplash.com/premium_photo-1733760125440-e20199e6dc11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8"
            alt="display_img"
          />
        </div>
        <div className={writeup["actual-text"]}>
          <h1>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam sequi
            dolor amet eaque eligendi corrupti. Itaque quo quibusdam ipsam,
            laudantium distinctio eveniet ut asperiores! Molestias accusamus
            neque corporis voluptates suscipit illum. Beatae quidem harum magni
            expedita pariatur suscipit?
          </h1>
          <h2>
            Voluptate fugit illum quo, vitae perferendis reiciendis, cumque ab
            earum impedit exercitationem praesentium assumenda vel iste. Maiores
            eligendi hic quidem recusandae. Quos, amet!
          </h2>
          <h3>
            Earum cumque vero voluptatum iure veritatis deleniti, culpa iste
            quia fugiat eveniet maxime, ipsa ea! Tenetur, error sed, eum
            necessitatibus quam odio, est esse id delectus odit suscipit quas
            nisi ipsum praesentium cum sapiente! Voluptas assumenda odio dolor,
            et voluptatibus voluptates praesentium.
          </h3>
          <h4>
            Deleniti unde veniam esse error quia, debitis incidunt at dolore
            inventore consectetur eaque? Tenetur unde quis repellat officia
            optio? Voluptate hic fugit laborum numquam eos delectus sapiente?
            Dolore perspiciatis consectetur, repellat, distinctio accusamus
            itaque esse iusto quidem expedita, magni sequi optio id sunt
            voluptatem sed illum fugit assumenda harum consequuntur blanditiis
            unde dolores quasi.
          </h4>
          <h5>
            Vel, delectus tenetur ex unde quam repudiandae dolorum rem nihil,
            deserunt nam doloremque commodi ducimus? Cum enim magnam suscipit
            cumque eum molestiae maxime culpa alias deserunt, voluptates illum
            repellendus aspernatur.
          </h5>
          <h6>
            Magni nostrum ducimus accusantium doloremque neque sed quae
            assumenda aperiam, repellendus delectus quis earum quaerat sunt
            dolore, repudiandae ullam, consequatur tempore in excepturi quisquam
            maxime provident ipsum.
          </h6>
          <p>
            Facilis dolor iste, rerum cumque voluptates molestias expedita
            reprehenderit enim ut sunt. Autem, tempora. Dolorum vel laboriosam
            excepturi sequi corrupti. Quas, nemo sequi unde molestias, aliquam
            minus cupiditate error eaque ipsum necessitatibus labore excepturi
            ratione velit dicta magni impedit earum asperiores est doloribus
            vitae assumenda quae eveniet soluta! Perferendis reiciendis dolorum
            eius vitae nisi, adipisci amet dolor saepe dignissimos molestiae
            ratione illo, veniam aspernatur tempore excepturi quasi cupiditate
            illum expedita sit quibusdam.
          </p>
          <p>
            Voluptate provident quidem libero et, laudantium sint molestias
            suscipit similique expedita inventore error aut. Aperiam cupiditate
            temporibus architecto. Corporis modi consequatur recusandae magni
            corrupti, magnam obcaecati harum, adipisci eaque quibusdam deleniti
            quia placeat praesentium minima labore incidunt dolorum expedita
            eius sapiente consequuntur.
          </p>
          <p>
            Aliquam earum nobis mollitia optio iusto recusandae inventore omnis
            ab laborum expedita iure, officia maxime, deleniti, obcaecati
            dolore? Et quia, quam expedita fugit omnis animi esse, consequuntur,
            hic quae dolore architecto odit laudantium laborum maiores sapiente
            atque.
          </p>
        </div>

        <div className={writeup.bio}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo
          accusamus iste cupiditate, laudantium animi.
        </div>
      </div>
    </>
  );
};
